# Second Brain

A graph-shaped memory system for LLM agents. Notes live as plain Markdown (an
Obsidian-compatible vault), get indexed into SQLite with local vector embeddings, and are
retrieved by combining semantic search with graph expansion over `[[wikilink]]` edges — so an
agent gets a small, relevant subgraph of notes instead of loading an entire knowledge base into
its context window.

Exposed to [Claude Code](https://claude.com/claude-code) as an MCP tool server, with a React
force-graph UI for visually inspecting the memory graph and debugging retrieval quality.

![Second Brain graph explorer running a search on the synthetic demo vault](docs/screenshot.png)

[Try the synthetic demo](docs/DEMO.md) to explore the graph, inspect a note, and run a search
in a disposable project copy.

## Why graph-expanded retrieval

Pure vector search returns notes that are semantically similar to the query — but a note's
*most useful neighbors* are often only loosely similar in embedding space while being tightly
linked in the vault's own structure (a concept and its concrete example, a claim and its
counter-example). Second Brain treats the vault's own `[[wikilink]]` edges as a second signal:
find good seed notes by embedding similarity, then walk outward through the note graph to pull
in connected context the embedding alone would miss.

**That hypothesis does not hold up on the benchmark below.** On a 300-note synthetic vault with
120 queries, graph expansion never beat pure vector search at an equal token budget — it either
contributed nothing at all or actively cost recall. The numbers, and what they do and don't
show, are in [Evaluation](#evaluation).

## How retrieval works

```
query
  │
  ▼
embed (nomic-embed-text, 768-dim, local via Ollama)
  │
  ▼
sqlite-vec KNN search  ──────────────►  k seed nodes (default k=5)
  │
  ▼
BFS graph expansion over wikilink edges, up to `hops` levels (default 2, either direction)
  │
  ▼
rank: seeds first (by vector distance) → 1-hop → 2-hop → ...
  │
  ▼
greedy trim to a token budget (default ~2,000 tokens), reading note bodies from disk
  │
  ▼
ranked subgraph of notes, each tagged with hop distance and seed/non-seed status
```

See `src/retrieve.js` for the implementation — it's the single function (`retrieve(query,
opts)`) that every consumer (MCP tool, debug UI, CLI) calls, so what you see in the UI is
exactly what the agent gets.

## Architecture

```
vault/*.md ──indexer──► data/index.db (SQLite + sqlite-vec)
                              │
                              ├── mcp-server/  (MCP tool for Claude Code)
                              └── ui/          (React force-graph debug UI)
```

- **`vault/`** — Markdown notes with YAML frontmatter (`name`, `description`, `type`, `tags`)
  and `[[wikilink]]` edges in the body. Obsidian-compatible; edit with Obsidian or any editor.
- **`src/db.js`** — SQLite schema: `nodes` (metadata), `nodes_vec` (a sqlite-vec virtual table
  holding 768-dim embeddings), `edges` (typed, currently `'link'`).
- **`src/embed.js`** — embeds text via a local Ollama server running `nomic-embed-text`. No API
  cost, no data leaves the machine.
- **`src/indexer.js`** — walks the vault, upserts nodes, and re-embeds only notes whose content
  hash changed since the last index. A second pass resolves wikilinks into edges once every
  note's name is known (so forward references — links to notes indexed later — resolve
  correctly).
- **`src/retrieve.js`** — the retrieval algorithm described above.
- **`mcp-server/index.js`** — registers a `search_memory` MCP tool wrapping `retrieve()`.
- **`ui/`** — a small Express API (`ui/server.js`) plus a React force-graph frontend for
  browsing the graph and running ad-hoc searches against the live index.

## Quick start

Use Node.js 22 with npm and [Ollama](https://ollama.com). From the project directory, install
the locked dependencies:

```bash
npm ci
```

Start Ollama if it is not already running. If you start it with `ollama serve`, leave that
terminal open. Pull the embedding model and then index and query the vault:

```bash
ollama pull nomic-embed-text
npm run index
npm run retrieve -- "How does graph expansion work?"
```

The indexer reads `vault/` recursively and writes `data/index.db`. The CLI prints JSON with
each result's note text, seed status, and hop distance. Use the [synthetic demo](docs/DEMO.md)
to run these commands against a small, reproducible set of sample notes.

To browse the graph, start the API and frontend in separate terminals:

```bash
npm run ui:api    # debug API on :3001
npm run ui:dev    # Vite dev server, usually on :5173
```

Open the URL printed by Vite. Select a node to read its linked note or enter a query to
highlight the seed matches and expanded neighbors.

### Using it as an MCP tool

After indexing, register the stdio server from the project directory. See the
[Claude Code MCP documentation](https://code.claude.com/docs/en/mcp) for registration options.

```bash
claude mcp add --transport stdio second-brain -- node "$PWD/mcp-server/index.js"
```

Other MCP clients can launch the same entry point with `node` and the absolute script path.
The `search_memory` tool takes a string `query` and an optional seed count `k`. It returns
Markdown with each note labeled as a seed match or by its hop distance from the nearest seed.

## Adding notes

Any `.md` file under `vault/` with wikilink edges:

```markdown
---
name: My Concept
title: Short Display Label
date: 2026-07-06
description: One-line summary shown in search results
type: concept
tags: [example, demo]
---

Body text here. Link to related notes with [[Another Concept]].
```

`name` is the **wikilink resolution key** — `[[My Concept]]` matches it, so it must be unique
and stable. `title` and `date` are display-only: the graph UI labels nodes with `title` (falling
back to `name`) and shows `date` as a field in the inspector panel. Renaming a note means
updating `name` and every link to it; retitling one is free.

Notes distilled from transcripts get all three automatically. To backfill titles into notes that
predate the field:

```bash
npm run retitle              # dry run — prints proposed titles, writes nothing
npm run retitle -- --apply   # write them into frontmatter
```

It summarizes each note with local `llama3.1:8b`, rejects unusable output (too long, too vague,
generic filler like "Conversation Summary") and falls back to a de-dated slug rather than
letting a bad generation into the vault. `date` comes from the filename's `YYYY-MM-DD` prefix,
falling back to `updated`.

Re-run `npm run index` after edits — only notes whose content actually changed get re-embedded,
so incremental re-indexing is cheap.

## Evaluation

`eval/` contains a self-contained retrieval benchmark. It runs against a generated 300-note
vault (20 topics × 15 notes, ~410 tokens each, fixed seed, committed) with 120 queries.

**Ground-truth rule, in one sentence:** each topic seeds 6 concepts, each concept is mentioned
by 4–7 notes in that topic chosen *independently of the link graph*, and a query's relevant set
is exactly the notes mentioning its concept. Relevance is therefore defined by content, never
by adjacency — defining it as "the seed's link neighbourhood" would have handed graph retrieval
a ~100% score by construction and measured nothing.

```bash
npm run eval:index      # build the eval index (needs Ollama)
npm run eval            # run every system on the frozen vault
npm run eval:test       # unit-test the metric functions
```

### Headline — 2,000-token budget

| System | recall@budget | precision@budget | MRR | mean tokens |
|---|---|---|---|---|
| Graph (k=5, hops=2) | 58.9% ± 22.5% | 80.2% | 0.936 | 1,802 |
| Vector only (k=200, hops=0) | 58.9% ± 22.5% | 80.2% | 0.936 | 1,802 |
| Full vault | 100% | 1.8% | n/a | 123,145 |

Retrieval of either kind returns **98.5% fewer tokens than loading the whole vault** at 59% of
its recall. But the two retrieval rows are *identical*, and that is the most interesting result
here rather than a copy-paste error: `retrieve()` ranks every seed ahead of every expanded
node, so with `k=5` and ~410-token notes, five seeds exhaust a 2,000-token budget before graph
expansion contributes a single note. **At the shipped defaults, graph expansion is inert.**

### Where expansion is active, it loses

| Budget | Graph recall | Vector recall | Δ | t | significant | expanded notes returned |
|---|---|---|---|---|---|---|
| 500 | 17.5% | 17.5% | +0.0 | 0.00 | no | 0.0 |
| 1,000 | 31.0% | 31.0% | +0.0 | 0.00 | no | 0.0 |
| 2,000 | 58.9% | 58.9% | +0.0 | 0.00 | no | 0.0 |
| 4,000 | 70.5% | 79.9% | **−9.4 pp** | −7.83 | yes | 3.8 |
| 8,000 | 85.0% | 88.2% | **−3.2 pp** | −2.05 | yes | 13.8 |

Forcing expansion to participate by shrinking the seed count tells the same story — every note
spent on a graph neighbour would have been better spent on the next-nearest note by embedding:

| k (seeds) | recall | precision | of returned notes, expanded |
|---|---|---|---|
| 1 | 31.4% | 40.0% | 3.4 |
| 2 | 38.5% | 50.8% | 2.1 |
| 3 | 48.7% | 65.0% | 1.1 |
| 5 | 58.9% | 80.2% | 0.0 |

Significance is a paired t-statistic over per-query differences (|t| ≥ 2 ≈ p < 0.05); pairing
matters because query difficulty varies far more than the systems do.

### Limitations — what this does not show

- **The ground truth rewards topical relevance, which is the thing vector search optimises
  directly.** Graph expansion is meant to serve *associative* recall — pulling in the concrete
  example attached to a claim, which a reader wants but which is not lexically about the query.
  This benchmark gives no credit for that, and I could not define it without reintroducing the
  circularity the ground-truth rule exists to avoid. So the honest claim is narrow: *for
  content-similarity retrieval under a token budget, graph expansion does not help.* It is not
  evidence that link structure is useless.
- **The vault is synthetic**, and its link structure matches the generator's assumptions
  (topic-dense links, 12% cross-topic). Real vaults link more deliberately.
- **Concept phrases recur verbatim** across the notes that mention them, so absolute recall is
  probably optimistic for both systems. It does not bias the comparison — both read identical
  embeddings from the identical index.
- **`chars/4` token estimate** is a heuristic, so budgets are approximate.
- 300 notes is small enough that the whole vault fits in a large context window; these results
  say nothing about behaviour at 10,000 notes.

Raw per-query results are written to `eval/results/` and never overwritten.

## Known limitations

- **Single-author trust model.** Retrieved note content is passed into the agent's context
  unfenced — fine for a vault you write yourself, worth hardening (see `REVIEW.md` #9) before
  ever indexing untrusted or externally-synced notes.
- **Vault names must be unique** for wikilink resolution to work correctly; see `REVIEW.md`
  for known edge cases (duplicate names, case-sensitivity) around this.
- See [the code review](REVIEW.md) for open issues and resolved findings, including case-sensitive
  links, missing timeouts on embedding requests, and the indexing retry fix.

## Project layout

```
second-brain/
├── vault/           notes (Markdown + frontmatter)
├── data/             index.db (gitignored — generated by npm run index)
├── eval/             retrieval benchmark
│   ├── vocab.js        20 authored topic vocabularies + concepts
│   ├── generate-vault.js  seed → eval/vault + ground-truth.json
│   ├── metrics.js      recall / precision / MRR / paired t (unit-tested)
│   ├── run.js          runs every system, writes eval/results/
│   └── vault/          the frozen, committed synthetic vault
├── src/
│   ├── db.js          schema + connection
│   ├── embed.js        Ollama embedding client
│   ├── indexer.js      vault → SQLite indexer
│   └── retrieve.js     the retrieval algorithm
├── mcp-server/
│   └── index.js         MCP tool server
└── ui/
    ├── server.js        debug API
    └── src/               React force-graph UI
```
