# CLAUDE.md — second-brain

Graph-shaped memory vault with local semantic retrieval, exposed to Claude Code as an MCP tool.
Notes live as plain Markdown (Obsidian-compatible) and are indexed into SQLite + sqlite-vec;
retrieval does vector search for seeds, then expands the wikilink graph.

## Architecture

```
vault/*.md ──index──> data/index.db (SQLite + sqlite-vec)
   │                        │
   │                        ├── retrieve() ──> mcp-server (MCP tool for Claude Code)
   │                        └── retrieve() ──> ui/ (React force-graph debug UI)
```

- **`src/db.js`** — schema + connection. Tables: `nodes` (metadata), `nodes_vec` (vec0 virtual
  table, 768-dim `nomic-embed-text` embeddings), `edges` (`type` = 'link'). `EMBEDDING_DIMS=768`.
- **`src/embed.js`** — one function `embed(text)` → 768-dim vector via local Ollama
  (`nomic-embed-text`). No API cost. Throws with a clear message if Ollama is down.
- **`src/indexer.js`** — walks `vault/`, two-pass index: (1) upsert nodes + embeddings (content
  hashed for incremental re-embed), (2) resolve `[[wikilink]]` edges once all note names known.
  Deletes rows for files removed from disk.
- **`src/retrieve.js`** — the core. Embed query → sqlite-vec KNN (k seeds) → BFS over edges up
  to `hops` (default 2) → rank seeds-first-then-by-hop → trim to `tokenBudget` (default ~2000).
- **`mcp-server/index.js`** — registers the `search_memory` MCP tool over `retrieve()`.
- **`ui/server.js`** + `ui/src/` — read-only Express API + React force-graph UI hitting the
  *same* `retrieve()` the model uses (not a reimplementation — keep it that way).

## Commands

```bash
npm run index      # (re)index vault/ into data/index.db   — needs Ollama running
npm run retrieve "query"   # CLI retrieval, prints JSON
npm run mcp        # start the MCP server (stdio)
npm run ui:api     # debug API on :3001
npm run ui:dev     # Vite UI (different port)
```

Ollama must be running (`ollama serve`) with `nomic-embed-text` pulled for indexing/retrieval.

## Conventions & gotchas

- **stdout is reserved for the MCP protocol** in `mcp-server/` — diagnostics go to stderr only.
- Node names must be unique for wikilink resolution; the indexer keys edges by note `name`.
- **`name` vs `title`**: `name` is the wikilink key (stable, unique, usually a dated slug);
  `title` is a display-only short label and `date` is display-only metadata. The UI labels
  nodes with `title || name`. Never swap `title` in as the link key — it isn't unique.
  `npm run retitle` backfills both (dry run by default, `-- --apply` to write).
- The `chars/4` token estimate in retrieve.js is a heuristic, not exact.

## Known issues — see `REVIEW.md`

Before building on this, read `REVIEW.md`. Findings #1 (stale vectors on failed embed) and #7
(hardcoded vault dir) are **fixed**. Remaining findings still apply; #2/#3 (name resolution)
matter most now that the vault has subfolders, and **#10 is the important one** — graph
expansion returns nothing at the default `k`/`tokenBudget`, and hurts recall where it is
active. Don't describe graph expansion as a working feature without reading #10 first.

## Eval harness — `eval/`

`npm run eval` benchmarks retrieval against a frozen 300-note synthetic vault (see
`plans/EVAL-HARNESS.md` for the design, README § Evaluation for results). Notes:

- `eval/vault/` and `eval/ground-truth.json` are **generated and committed** — regenerate only
  via `npm run eval:generate`, which invalidates existing `eval/results/`.
- Nothing in `eval/` touches the real `vault/` or `data/index.db`; it uses `eval/data/`.
- The two systems compared are the *same* `retrieve()` with different options
  (`{k:5,hops:2}` vs `{k:200,hops:0}`) — never reimplement retrieval in the harness.
- `eval/metrics.js` is unit-tested (`npm run eval:test`); keep it that way.
