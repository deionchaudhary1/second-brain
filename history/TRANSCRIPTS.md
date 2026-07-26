# Transcript Ingestion — Implementation Summary (2026-07-19)

Implemented `plans/TRANSCRIPTS.md`: Claude Code session transcripts are now distilled into
PARA-organized vault notes that `search_memory` can retrieve in future sessions.

## What was built

- **`scripts/transcripts/extract.js`** — deterministic JSONL → markdown extraction into
  `.staging/transcripts/<sessionId>.md` (gitignored). Strips tool calls/results, sidechain
  (subagent) traffic, skill injections, and system reminders; renders slash commands as
  `/name args`. Three modes: explicit paths, `--all` (globs `~/.claude/projects/*/*.jsonl`),
  and stdin-JSON hook mode. stdout stays silent; diagnostics go to stderr.
- **`scripts/transcripts/distill.js`** — for each staged session, one headless
  `claude -p --model claude-haiku-4-5-20251001` call produces a 150–400-word note (summary,
  key decisions, outcome) plus a PARA bucket, written to `vault/<bucket>/<date>-<slug>.md`
  with frontmatter (`type: conversation`) and `[[wikilinks]]`.
- **`data/transcript-manifest.json`** (gitignored) — `sessionId → {staged hash, note path}`.
  Unchanged sessions are free to re-run; a *continued* session re-distills and overwrites its
  own note instead of colliding; the manifest saves after every note.
- **Wiring** — `npm run extract-transcripts`, `npm run distill`; `.staging/` and the manifest
  gitignored; a `SessionEnd` hook in `.claude/settings.json` runs extraction automatically
  after every session (distillation stays manual for now, per the plan).
- **REVIEW.md #1 fixed** (prerequisite): `src/indexer.js` now commits `content_hash` in a
  separate UPDATE only *after* the embed + vector insert succeed (new nodes insert with an
  empty pending hash). Verified on a fresh temp DB: run 1 embeds 3/3, run 2 skips 3/3.
  REVIEW.md and CLAUDE.md updated to reflect the fix.

## Deviations from the plan (improvements)

1. **Manifest instead of move-to-`done/`** for distill idempotency — handles continued
   sessions correctly (overwrite own note, never clobber another's) and makes re-runs free.
2. **Substance floor** — sessions with < 3 messages or < 400 chars (e.g. a lone `/clear`)
   are skipped without a model call. Added after the first validation run produced a
   useless "empty-session-clear-only" note; that note was removed.
3. **Backfill split** — validated distillation quality on 2 sessions before running the rest.

## Backfill results (verified)

- Extraction: 49 transcripts scanned, 45 staged, 4 skipped (zero real messages).
- Distillation: **37 notes written, 0 failures**, 8 more skipped by the substance floor.
  Buckets chosen: mostly `projects/`, several `resources/` and `areas/` — spot-checks looked
  correctly classified and genuinely readable.
- Index: `npm run index` → scanned=40, embedded=37, skipped=3, deleted=0.
- Retrieval smoke test: `npm run retrieve "what did I build for the gar-mem wardrobe app UI"`
  returns the four gar-mem conversation notes as top seeds. End-to-end flow confirmed.

## Known limitations / next steps

- Distilled notes' `[[wikilinks]]` mostly point at concept notes that don't exist yet, so the
  edge graph is still sparse (4 edges, all from the original sample notes). Edges will grow as
  concept notes appear; REVIEW.md #2/#3 (name-collision + case-sensitive link resolution)
  matter more now that the vault has subfolders.
- Distillation is manual (`npm run distill`) by design; automate later if quality holds
  (plan step 6).
- claude.ai (web) conversations remain out of scope — no local transcript files exist.
