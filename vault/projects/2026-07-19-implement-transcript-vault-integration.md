---
name: 2026-07-19-implement-transcript-vault-integration
title: "Claude Code Transcript Vault Integration"
date: "2026-07-19"
description: "Automated conversion of Claude Code session transcripts into a PARA-organized searchable vault, with LLM-powered distillation and SessionEnd hook automation."
type: conversation
tags: ["transcript-archiving","vault-integration","automation","memory-system"]
updated: 2026-07-19T23:40:15.121Z
sessionId: 7141cccf-758b-4f0b-8f89-452c9289773a
---

## Problem
Second-brain's vault held only 3 sample notes. The goal: make all 49 existing Claude Code sessions (42MB of transcript JSONL) discoverable by future sessions through semantic retrieval, organized by PARA (projects/areas/resources/archives).

## Design
Split into two stages to manage cost and latency:

1. **Extraction** (deterministic, free): JSONL → cleaned markdown, running on every `SessionEnd` hook. Strips tool JSON, system reminders, and noise; preserves readable conversation prose.
2. **Distillation** (LLM-powered): Haiku produces a short, wikilinked note per session with PARA classification. Runs on-demand (`npm run distill`), caching via manifest to skip unchanged sessions.

## Key decisions
- **Manifest** (`data/transcript-manifest.json`): Tracks distilled sessions by content hash, so continued sessions update their own note instead of colliding.
- **Substance floor**: Skip sessions with <3 messages (too trivial to model), avoiding wasted calls and low-quality vault notes.
- **Bug fix first**: Fixed REVIEW.md #1 (stale vectors on failed embed) before bulk indexing — committing content hash only after successful embed.

## Outcome
- Extracted all 49 sessions; 37 succeeded distillation into vault notes (4 had zero real messages, 8 skipped as too trivial).
- Full PARA structure in place; smoke test confirms `retrieve("gar-mem UI")` returns the four gar-mem session notes as seeds.
- Workflow: `npm run extract-transcripts` (auto via hook) → `npm run distill` (manual, weekly) → `npm run index` → `npm run retrieve <query>`.
- Sessions now part of `search_memory` MCP tool for all future conversations.

## Limitations
Wikilink graph is sparse (4 edges); distilled notes link to concept notes that don't exist yet. REVIEW.md #2/#3 (name collisions, case-sensitive links) matter more now with subfolders — documented for future work.
