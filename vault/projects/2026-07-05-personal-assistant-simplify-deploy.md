---
name: 2026-07-05-personal-assistant-simplify-deploy
title: "Personal Assistant Refactor Notes"
date: "2026-07-05"
description: "Multi-phase refactor of task-manager app from calendar-aware scheduler to terminal-styled single page, deployed as macOS LaunchAgent PWA."
type: conversation
tags: ["fastapi","react","orchestration","pwa","deployment"]
updated: 2026-07-12T21:37:29.814Z
sessionId: db8016f3-dc87-48fc-86f6-a4097c3a55a5
---

Completed three sequential refactor plans (SIMPLIFY → TODO → PWA) on personal-assistant, reducing from a calendar/scheduling system to a minimal task list with Ollama-powered AI news digest.

**Orchestration pattern:** used frugal-fable (parallel Sonnet subagents on disjoint backend/frontend trees, kept integration review). Each agent ran behind verification gates (pytest, TypeScript build, grep for dead references), but contract seams only surfaced in cross-tree diff review:
- `/schedule/run` API mismatch: backend declared required request body, frontend sent empty POST (fixed both to make body optional with explicit `start_date`)
- Week window misalignment: scheduler defaulted to today while view showed Monday-start week (fixed by passing Monday to run call)
- Frontend agent removed per-row Edit/Delete controls, making tasks undeletable — restored as terminal-styled `[rm]` button
- Orphaned uvicorn from prior session held port during smoke test (killed manually)

**Deployment:** built as always-on macOS LaunchAgent on :8000 with PWA manifest (Safari/Chrome installable). Created `backend/deploy/reload.sh` script to rebuild frontend + restart service after code changes — needed because builds are frozen into `dist/` and service must restart to pick up Python changes.

**Tech:** collapsed from 5 models to 2 (Task + AppMeta, pre-shaped for [[task-care]] extension); moved sort logic to `app/ordering.py`; handled DB migration in-place with backup. Integrated existing Ollama setup for arXiv news (PARSE.md implementation running).

**State:** SIMPLIFY/TODO/PWA live and verified; user can now reload via single bash command. PARSE.md backend agent still working when transcript ended.
