# Conversation-to-Vault Ingestion (PARA)

## Goal

Turn Claude Code session transcripts (`~/.claude/projects/<project-slug>/*.jsonl`) into
markdown notes inside `vault/`, organized as PARA (`projects/`, `areas/`, `resources/`,
`archives/`), so that `search_memory` can surface relevant past conversations to future
sessions — not just the three hand-written sample notes that exist today. New/continued
sessions should keep the vault up to date automatically, without a manual export step.

## Approach

Two things happen to a transcript before it's useful as a vault note, and they have very
different costs — keeping them as separate stages is the load-bearing decision here:

1. **Extraction (deterministic, free, fast).** Parse a session's JSONL into clean
   markdown: keep `user`/`assistant` text, drop `queue-operation` rows, tool-call/tool-result
   blobs, and injected skill/system-reminder text. No model call — this is a straight parser
   and can run on every `SessionEnd` with no cost or latency concern.
2. **Distillation + PARA classification (needs judgment, small LLM cost).** A raw session,
   even after extraction, is still often 5-50KB of back-and-forth — too long and unfocused to
   embed well or fit `retrieve.js`'s ~2000-token budget (REVIEW.md #8 already flags budget
   trimming as a sharp edge). This stage summarizes a session into a short note (what was
   worked on, decisions made, outcome) with frontmatter and `[[wikilinks]]` to related notes,
   and picks which PARA bucket it belongs in.

| Option for stage 2 | Cost | Quality | Notes |
|---|---|---|---|
| Heuristic only (folder → bucket, first N lines → description) | Free | Low | No real distillation, just truncation; wikilinks never resolve |
| Headless `claude -p` call per session (**recommended**) | Small, per-session LLM call | High | Run with Haiku 4.5 (`--model claude-haiku-4-5-20251001`) — this is bounded, verifiable summarization work, exactly what should be delegated to a cheap model rather than run on Fable |
| Local Ollama LLM | Free | Medium | No extra cost, but summarization quality from small local models is noticeably worse for PARA classification judgment calls |

Recommendation: **deterministic extraction on every `SessionEnd` hook (stage 1), batched
distillation via a cheap headless model call (stage 2)** — stage 2 doesn't need to happen
synchronously at session end; a queued/batched job is fine and keeps the hook itself fast.

PARA bucket guessed by the distillation prompt from session content and `cwd`, with a
simple default: active project directories → `projects/`, cross-project recurring topics
(e.g. "career", "claude-code-config") → `areas/`, reference/how-to material → `resources/`,
anything the model tags as finished/stale → `archives/`.

## Changes Required

- **`scripts/transcripts/extract.js`** (new) — reads a `.jsonl` transcript path, outputs
  clean markdown to a staging directory (not `vault/` directly). Keyed by `sessionId`;
  re-running on a continued session overwrites idempotently. Mirrors the content-hash-skip
  pattern already used in `src/indexer.js` so re-extracting an unchanged session is a no-op.
- **`.staging/transcripts/`** (new, gitignored) — raw extracted markdown, one file per
  session, holding area before distillation. Never indexed directly.
- **`scripts/transcripts/distill.js`** (new) — for each un-distilled staged file, calls
  `claude -p` headless with a distillation prompt, writes the result into
  `vault/{projects,areas,resources,archives}/<date>-<slug>.md` with frontmatter
  (`name`, `description`, `type`, `tags`, `updated`) and `[[wikilinks]]`.
- **`data/transcript-manifest.json`** (new, lives in the already-gitignored `data/`) — maps
  `sessionId → {hash of staged file, vault note path}`. *(Design change from the original
  move-to-`done/` idea: a manifest lets a **continued** session re-distill and overwrite its
  own existing note instead of colliding with it, and makes unchanged-session re-runs free.)*
  The manifest is saved after every note so a mid-run failure loses nothing.
- **Substance floor** *(added during implementation)* — sessions with fewer than 3 messages or
  under 400 chars of content (e.g. a lone `/clear`) are marked skipped in the manifest and get
  neither a model call nor a vault note.
- **Slug uniqueness** — date-prefix every generated note name (`2026-07-19-second-brain-...`)
  to avoid the name collisions REVIEW.md #2 already warns about; distillation script should
  hard-fail (not silently overwrite) on a slug collision.
- **`.claude/settings.json`** (project-scoped, new hook entry) — a `SessionEnd` hook that
  runs `node scripts/transcripts/extract.js` using the `transcript_path` the hook receives
  on stdin, so no path-guessing is needed. Stage 2 (`distill.js`) runs separately — either a
  manual `npm run distill` command initially, or a periodic job later; do not chain it
  synchronously off the hook, since a per-session LLM call adds latency to every session close.
- **`package.json`** — add `npm run extract-transcripts` and `npm run distill` scripts.
- **`src/indexer.js` / `src/db.js`** — no changes needed. `walkMarkdownFiles()` already
  recurses subdirectories, so PARA folders under `vault/` index today with zero code changes.
- **Prerequisite: REVIEW.md #1** (stale embeddings on failed embed mid-index) should be fixed
  before backfilling ~49 sessions through the indexer — a mid-run Ollama hiccup during a
  49-note bulk index is far more likely than during today's 3-note vault, and finding #1 means
  a failure there silently strands wrong vectors with no error.

## Cost & Services

- Extraction (stage 1): free, local, no external calls.
- Distillation (stage 2): each session costs one small headless model call. Using Haiku 4.5
  keeps this cheap; ballpark a few hundred input tokens (extracted transcript) and a couple
  hundred output tokens per session — trivial against Anthropic API pricing, and the backfill
  of 49 existing sessions is a one-time cost, not recurring.
- Ollama (`nomic-embed-text`) for the vault embedding step is unchanged — free, local, already
  a dependency.
- No new paid services introduced.

## Steps

1. Fix REVIEW.md #1 (write `content_hash` only after embed succeeds) — do this first since
   the backfill in step 4 is exactly the failure mode it protects against.
2. Write `scripts/transcripts/extract.js` and validate it against 2-3 real transcripts by hand
   (including one resumed/continued session) — confirm the stripped markdown is actually
   readable and tool noise is gone.
3. Write `scripts/transcripts/distill.js`: headless `claude -p` call with a distillation
   prompt (session → note body + frontmatter + PARA bucket), writing into the right
   `vault/<bucket>/` folder with a unique slug. Run against the same 2-3 sessions from step 2
   and inspect output quality before trusting it at scale.
4. One-time backfill: run extraction + distillation over all 49 existing sessions across every
   project slug in `~/.claude/projects/`. Spot-check PARA classification and re-run
   `npm run index` to confirm the notes index and retrieve sensibly.
5. Add the `SessionEnd` hook (project-scoped `.claude/settings.json`) so extraction runs
   automatically going forward; leave distillation as a manual `npm run distill` step
   initially so quality can be watched before it's fully hands-off.
6. Once distillation output has been trustworthy for a while, decide whether to automate
   stage 2 too (e.g. a periodic cron/loop rather than per-session, to keep session-close
   latency unaffected).

## Out of Scope

- claude.ai (web) conversation history — no local transcript file exists for those; would
  require a manual data export and a separate importer, not covered here.
- Automatic re-distillation when a note is manually edited in the vault (human edits to a
  distilled note should be treated as authoritative going forward, not overwritten).
- Cross-session deduplication of near-identical topics (e.g. many small sessions on the same
  bug) — the eval harness (`../plans/EVAL-HARNESS.md`, which Deion is building himself) is the
  right place to measure whether that's actually a retrieval-quality problem before solving it.
- Automating stage 2 (distillation) into the `SessionEnd` hook itself — deferred per step 6.
