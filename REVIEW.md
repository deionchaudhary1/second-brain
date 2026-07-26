# Code Review — second-brain

Senior-engineer-style review of the full codebase (src/, mcp-server/, ui/server.js), July 2026.
Ordered by severity. Each finding notes why it matters and how an interviewer might probe it.

---

## Correctness bugs

### 1. Failed embedding permanently strands a stale vector (indexer.js:136–170) — **FIXED July 2026**

> Fixed: `content_hash` is now committed in a separate UPDATE only after the embed +
> vector insert succeed (new nodes insert with an empty pending hash). A failed embed
> mid-run leaves the note marked as still needing re-embed. Original finding kept below.

`updateNode.run(...)` writes the new `content_hash` **before** `embed()` is called. If the
embedding fails partway through a run (Ollama not running, model not pulled, network hiccup on
note 50 of 100), the run aborts — but every note updated before the failure now has its new
hash stored alongside its **old** embedding. The next `npm run index` compares hashes, sees
"unchanged", and skips re-embedding forever. Retrieval then silently searches against stale
vectors with no error and no way to detect it.

**Fix:** write `content_hash` only after the embed + `insertVec` succeed (move the
`updateNode`/`insertNode` hash write after the embed, or store hash in a second UPDATE), or
wrap each note's update+embed in a per-note transaction. Also worth adding a `--force` reindex
flag as an escape hatch.

**Interview angle:** "what happens if indexing crashes halfway?" is the first question anyone
asks about an incremental indexer. Have the answer.

### 2. Duplicate note names silently corrupt the link graph (indexer.js:159)

`nameToId.set(note.name, nodeId)` — if two notes share a basename (Obsidian explicitly allows
`projects/ideas.md` and `archive/ideas.md`), the last-parsed one wins and **every** wikilink
to that name resolves to it. No warning, wrong edges, and BFS expansion then walks the wrong
subgraph. Fix: detect collisions and either warn, resolve by shortest path (Obsidian's rule),
or key by full path with a name→paths multimap.

### 3. Wikilink resolution is case-sensitive; Obsidian's is not (indexer.js:177)

`[[Semantic Search]]` will not resolve to a note named `semantic-search` or `Semantic search`
— the `nameToId.get(linkName)` lookup is exact. In real Obsidian vaults, case-mismatched links
are common and resolve fine, so importing a real vault will silently drop edges. Fix: normalize
names (lowercase) on both sides of the map.

### 4. `ON DELETE CASCADE` never fires (db.js:45–46)

SQLite ships with `foreign_keys = OFF` per connection; `openDb` sets WAL but never
`db.pragma("foreign_keys = ON")`. The schema's `ON DELETE CASCADE` on `edges` is therefore
dead code. The indexer happens to delete edges manually (indexer.js:190), so nothing breaks
today — but the schema documents a guarantee the runtime doesn't provide, and any future code
path that deletes a node directly will leave orphaned edges. Fix: enable the pragma (and keep
the manual deletes, since `nodes_vec` is a virtual table that FKs can't cover anyway).

## Design & robustness

### 5. Frontmatter-only changes trigger unnecessary re-embeds (indexer.js:78 vs 163)

The change detector hashes the **raw file** (`sha256(raw)`), but the embedded text is
`name + description + content`. Editing `tags:` or `updated:` in frontmatter changes the hash
and re-embeds identical text. Harmless at 3 notes; wasteful at 3,000. Fix: hash the same
string you embed.

### 6. No timeout on Ollama calls (embed.js:12)

`fetch` has no `AbortSignal.timeout(...)`. If Ollama hangs (model loading, GPU contention),
`retrieve()` hangs — and since the MCP server calls it synchronously per tool call, Claude
Code's tool call hangs with it. A 30s timeout with a clear error is a five-line fix.

### 7. `retrieve()` hardcodes the vault dir but parameterizes the DB path (retrieve.js:10, 34) — **FIXED July 2026**

> Fixed: `retrieve()` now takes `opts.vaultDir` (defaulting to the real vault), and an
> unreadable note file logs a loud warning to stderr instead of silently returning empty
> content. Needed by the eval harness, which points the same `retrieve()` at `eval/vault`.


`opts.dbPath` exists but `VAULT_DIR` is fixed relative to `src/`. Pointing at a different
DB without the matching vault silently returns nodes with empty `content` (the
`try { readFileSync } catch { content = "" }` swallows the mismatch). Either parameterize both
or fail loudly when a node's file is missing — an empty-content node inside the token budget
is worse than an error.

### 8. Budget trim stops at the first oversized node (retrieve.js:131)

The loop `break`s when the next node would exceed the budget, so a large 1-hop note blocks
smaller 2-hop notes that would fit. That's a defensible choice (preserves strict rank order),
but it should be a *documented* choice — and your eval harness (plans/EVAL-HARNESS.md) can
actually measure whether skip-and-continue beats break here. Nice example of a tunable to
benchmark rather than guess.

### 9. Retrieved note content is injected verbatim into the agent's context (mcp-server/index.js:35–40)

For a system whose whole purpose is feeding notes into an LLM, note content is a prompt-injection
surface: a note containing "ignore previous instructions…" gets concatenated into the tool
result unmarked. Low risk while you author every note, but worth (a) fencing note content in
the tool output (e.g. wrapping each note body in a clearly delimited block) and (b) a README
note acknowledging the trust model. Interviewers working on agent products ask about exactly this.

### 10. Graph expansion is inert at the default settings (retrieve.js:86–98, 131) — **found by the eval harness, July 2026**

Ranking puts *every* seed ahead of *every* expanded node, and the trim loop stops at the first
node that doesn't fit. With the shipped defaults (`k=5`, `tokenBudget=2000`) and realistic
~400-token notes, five seeds consume the entire budget, so no expanded node is ever returned.
Measured over 120 benchmark queries: graph expansion contributed **0 notes on every single
query**, and `hops=0/1/2/3` produce byte-identical output. The headline feature does nothing in
its default configuration.

Worse, where expansion *is* reachable (budget ≥ 4000, or `k` ≤ 3) it measurably *hurts*:
−9.4 pp recall at a 4000-token budget (t = −7.83, n = 120) versus pure vector search at the
same budget. A note spent on a graph neighbour is consistently worth less than the
next-nearest note by embedding distance.

**Fix options,** in increasing order of ambition: (a) at minimum document that `k` and
`tokenBudget` must be chosen together, since `k × mean_note_tokens ≥ tokenBudget` disables the
graph entirely; (b) interleave rather than strictly stratify — reserve a fraction of the budget
for expanded nodes so seeds cannot starve them; (c) rank by a blended score (vector distance
decayed by hop count) instead of hop-major ordering, which is what makes (b) unnecessary.
Note that (b) and (c) only matter if expansion can be made to pay for itself at all — on the
current benchmark it cannot, so measure before building.

**Interview angle:** this is the good kind of story — a benchmark that falsified the project's
own premise, and was believed over the premise. See README § Evaluation.

## Scalability notes (fine today, know the ceilings)

- **BFS loads the entire `edges` table per query** (retrieve.js:54). Fine to ~10⁴ edges;
  beyond that, use recursive-CTE expansion or cache the adjacency map across calls.
- **Embedding is strictly sequential** (indexer.js:164). Ollama can handle a few concurrent
  requests; a small worker pool (concurrency 4) would cut large-vault index time ~3–4×.
- **`chars/4` token estimate** (retrieve.js:128) skews short for code-heavy notes. Fine as a
  budget heuristic; just don't present the number as exact.
- **Every request opens/closes the DB** (ui/server.js, retrieve.js). Correct and simple;
  becomes the bottleneck only under concurrent load, which this tool doesn't have.

## What's genuinely good (keep, and say in interviews)

- Two-pass indexing (upsert all nodes → resolve all links) is the right structure for forward
  references — links to notes created later in the walk resolve correctly.
- Deletion handling (removing vec rows and edges for files gone from disk) is a case most
  hobby indexers forget entirely.
- The MCP error path returns `isError` content instead of crashing the transport, and the
  comment about stdout being reserved for the protocol shows real understanding of MCP's design.
- The debug UI hitting the *exact same* `retrieve()` as the agent — not a parallel
  reimplementation — is the correct instinct; it means what you see is what the model gets.

## Suggested fix order

1. #1 (stale embeddings) — correctness, and the fix teaches transactional thinking.
2. #4 (foreign_keys pragma) — one line.
3. #6 (fetch timeout) — five lines.
4. #2 + #3 (name resolution) — do together; they're the same subsystem.
5. #5, #7 — cleanups when touching those files anyway.
