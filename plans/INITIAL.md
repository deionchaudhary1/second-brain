# Second Brain — Initial Plan

## Goal
A graph-shaped memory bank (Obsidian-style notes) that gets searched by semantic
similarity to whatever the model is currently reasoning about, so only a small
relevant subgraph is pulled into context instead of the whole vault. Primary
motivation: reduce token cost while preserving long-term memory/associative recall.

## Architecture

### 1. Storage layer (source of truth)
- Plain markdown files, one atomic concept/memory per file.
- YAML frontmatter: `name`, `description`, `type`, `tags`, `created`, `updated`.
- Body uses `[[wikilinks]]` to reference related notes — this is a real Obsidian
  vault, so it's human-editable and gets free native graph visualization as a
  bonus/debugging tool.
- Folder-per-type or flat vault with tags — flat + tags is easier to keep semantically
  organized as it grows.

### 2. Index layer
- Local SQLite DB with the `sqlite-vec` extension for vector search.
- Tables: `nodes(id, path, content_hash, embedding)`, `edges(src, dst, type)`.
- Edges parsed from `[[links]]` at index time; optionally add similarity-edges
  (cosine > threshold) so unlinked-but-related notes still connect.
- Embeddings from a local model (fastembed or Ollama `nomic-embed-text`) — no
  per-call API cost, since this runs potentially every turn.
- Incremental reindex: watch the vault dir, only re-embed files whose content
  hash changed.

### 3. Retrieval mechanism
- Input: a query string (the model's current reasoning/question).
- Step 1: vector search → top-k seed nodes.
- Step 2: graph expansion — pull 1-hop (and decayed 2-hop) neighbors of seeds,
  so directly-linked context comes along even if not semantically closest.
- Step 3: rank + trim to a token budget before returning.
- Ship as a standalone, testable CLI function first, independent of any
  integration point.

### 4. Integration point (how the model actually uses it)
Two options, not mutually exclusive — build (a) first:
- **(a) Agentic/on-demand (recommended default)**: expose retrieval as an MCP
  tool (`search_memory(query)`). Model calls it explicitly when it judges
  something is relevant. Best token efficiency — retrieval only fires when
  useful, and the model controls the query itself.
- **(b) Automatic/hook-based**: `UserPromptSubmit` hook embeds the incoming
  prompt and auto-injects top matches before the model even starts reasoning.
  Higher recall, but spends tokens on every turn whether or not it's needed.

#### 4a. Wiring the MCP server into Claude Code
- Implement the server with the official `@modelcontextprotocol/sdk` (Node) or
  `mcp` Python package — a single tool, `search_memory(query, k?)`, that calls
  the retrieval function from section 3 and returns the trimmed subgraph as
  text/JSON.
- Server talks to the SQLite index directly (same file the indexer writes to);
  no network hop, so latency is just embed-query + SQL.
- Register it with Claude Code via the CLI, scoped to this project so it's
  checked into the repo and shared with anyone who clones it:
  ```bash
  claude mcp add second-brain --scope project -- node ./mcp-server/index.js
  ```
  This writes an entry to `.mcp.json` at the project root, e.g.:
  ```json
  {
    "mcpServers": {
      "second-brain": {
        "command": "node",
        "args": ["./mcp-server/index.js"]
      }
    }
  }
  ```
- `--scope project` (checked into `.mcp.json`, shared via git) vs. `--scope
  local` (private, this machine only) vs. `--scope user` (available across all
  your projects, useful if the vault is personal rather than per-repo).
- Verify registration with `claude mcp list` / `claude mcp get second-brain`;
  inside a session, `/mcp` shows connection status and lets you inspect the
  exposed tool schema.
- Once connected, the model sees `search_memory` as a normal tool and decides
  when to call it — no code changes needed on the Claude Code side beyond the
  one-time `claude mcp add`.

### 5. Interactive graph tree UI
A visual, explorable view of the vault graph — separate from Obsidian's own
graph view, tailored to showing *what the retrieval system is doing*.
- **Purpose**: debug/trust tool — see which nodes exist, how they're linked,
  and (critically) which subgraph got activated/pulled in for a given query.
- **Stack**: a small local web app — React + a graph-rendering library
  (`react-force-graph` or `d3-force` for force-directed layout, or `cytoscape.js`
  if you want built-in tree/hierarchical layout modes too). Backend is just a
  thin API over the SQLite index (`/nodes`, `/edges`, `/search?q=`).
- **Core interactions**:
  - Force-directed graph view of all nodes, colored/sized by type or recency.
  - Click a node → expand its neighbors, show frontmatter + content in a side panel.
  - Query box that runs the same retrieval function as the model uses, then
    highlights the activated subgraph (seed nodes vs. expanded neighbors vs.
    unrelated) directly on the graph — this doubles as a way to sanity-check
    and tune the retrieval ranking/threshold.
  - Toggle between force-directed (association view) and tree/hierarchical
    layout (structure view, e.g. by tag or folder) — cytoscape supports both
    layout modes on the same data without re-architecting.
- **Build order**: read-only viewer first (render existing nodes/edges) →
  add query highlighting → add editing (create/link nodes from the UI) last,
  since editing can also just happen in Obsidian directly.

## Why this saves tokens
No LLM call is needed for retrieval — embedding search + graph traversal is
local and cheap. A vault that grows to thousands of notes still only surfaces
a few KB of actually-relevant content per query, instead of resending an
ever-growing memory file every turn.

## Phased build order
1. Vault scaffold + frontmatter schema.
2. Indexer script (embed + parse links → SQLite), incremental reindex.
3. Retrieval function (vector search + graph expansion + token-budget trim)
   as a standalone, independently testable CLI.
4. Wrap retrieval as an MCP server tool for on-demand agentic use.
5. Interactive graph tree UI (read-only viewer → query highlighting → editing).
6. (Optional) hook-based auto-suggest layer once the on-demand flow is proven.
