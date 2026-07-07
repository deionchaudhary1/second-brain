# Second Brain — Implementation Summary

Implements the plan in `plans/INITIAL.md`, phases 1-5. Phase 6 (hook-based
auto-suggest) was left deferred, as the plan itself specifies it should only
be added once the on-demand (MCP) flow is proven out.

## What was built

- **Vault** (`vault/*.md`) — 3 example notes with YAML frontmatter (`name`,
  `description`, `type`, `tags`, `created`, `updated`) and `[[wikilinks]]`,
  establishing the schema contract for the rest of the system.
- **Index layer** (`src/db.js`, `src/embed.js`, `src/indexer.js`) — SQLite
  with the `sqlite-vec` extension for vector search. Embeddings come from a
  local Ollama model (`nomic-embed-text`, 768-dim), so indexing has no
  per-call API cost. The indexer does incremental reindexing by content hash
  (skips re-embedding unchanged files), parses `[[wikilinks]]` into graph
  edges, and cleans up nodes/edges/vectors for files deleted from disk.
- **Retrieval** (`src/retrieve.js`) — the core CLI-callable function: embeds
  the query, vector-searches for top-k seed nodes, does BFS graph expansion
  out to `hops` levels (weighted by hop distance, closer wins), then trims
  to a token budget while always keeping at least the top seed.
- **MCP server** (`mcp-server/index.js`) — wraps retrieval as a single
  on-demand tool, `search_memory(query, k?)`, over stdio via the official
  `@modelcontextprotocol/sdk`. Registered with Claude Code at project scope
  (`claude mcp add second-brain --scope project`), which wrote `.mcp.json`.
  Errors (e.g. Ollama down) are caught and returned as tool errors rather
  than crashing the server.
- **Graph viewer UI** (`ui/`) — a thin Express API (`/api/nodes`,
  `/api/edges`, `/api/search`, `/api/content`) over the same SQLite index,
  plus a React app using `react-force-graph-2d` for a force-directed graph
  view. Supports click-to-inspect (side panel with frontmatter + content,
  neighbor highlighting) and query-highlighting (runs the same `retrieve()`
  function and visually distinguishes seed / 1-hop / 2-hop / unrelated
  nodes). Read-only, per the plan's build-order guidance — editing was
  explicitly deferred since Obsidian already covers that.

## How it was built

Work was delegated by task shape, with architecture, schema, and final
verification kept centrally:
- Repo scaffold, `.gitignore`, example vault notes, and the shared DB schema
  (`src/db.js`) were written directly, since they're the shared contract
  everything else depends on.
- `src/embed.js` + `src/indexer.js`, `src/retrieve.js`, and
  `mcp-server/index.js` were each built by a Sonnet-tier agent against a
  detailed handoff spec (exact schema, function signatures, verification
  commands), then independently re-verified (files re-read, verification
  commands re-run) before being accepted.
- The UI (`ui/`) was built by an Opus-tier agent given its larger surface
  area and design ambiguity, then verified: API endpoints re-tested
  directly via curl, `App.jsx` read for correctness, and the production
  build (`vite build`) re-run to confirm a clean compile.

## Verification status

- Indexer: confirmed idempotent (`embedded=0` on reruns with no vault
  changes) and correct edge topology across the 3 example notes.
- Retrieval: confirmed real queries return sensible seed + graph-expanded
  results within token budget, including edge cases (`hops=0`, tiny
  `tokenBudget`).
- MCP server: confirmed via a live stdio client — `tools/list` shows
  `search_memory` with the right schema, `tools/call` returns correct
  markdown-formatted results, clean disconnect, and the error path returns
  `isError: true` instead of crashing.
- UI: API layer and production build verified directly. Actual on-screen
  rendering and click/highlight interactions were **not** visually
  confirmed — this environment has no browser tool. Run `npm run ui:api`
  and `npm run ui:dev` in two terminals to check that by hand.

## Not built

- Phase 6 (`UserPromptSubmit` hook for automatic retrieval) — intentionally
  deferred per the plan's own recommendation.
- Node creation/editing in the UI — intentionally deferred per the plan's
  build-order guidance (section 5); Obsidian already covers this.
