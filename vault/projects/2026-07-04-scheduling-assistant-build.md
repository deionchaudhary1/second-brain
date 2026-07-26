---
name: 2026-07-04-scheduling-assistant-build
title: "Personal Scheduling Assistant Build"
date: "2026-07-04"
description: "Built complete personal scheduling assistant with FastAPI backend, React frontend, local LLM task parsing, Google Calendar sync, and native notifications."
type: conversation
tags: ["fastapi","react","scheduling","ollama","full-stack"]
updated: 2026-07-04T08:29:50.257Z
sessionId: baea9d12-3fd8-4622-8f3d-f057bf53cc41
---

Built a complete personal scheduling assistant (all 5 phases from plan): FastAPI backend + React/Vite frontend with task scheduling, Google Calendar sync, local Ollama (llama3.1:8b) for task parsing/duration estimation, macOS notifications via osascript, and end-of-day rollover.

**Architecture decisions:**
- Backend: FastAPI + SQLite + in-process APScheduler for notifications/calendar polling; no external job queue for single-user app
- Pure scheduler engine (zero I/O) for testability and determinism; LLM only generates inputs (duration estimates, task parsing), never makes scheduling decisions
- Frontend: thin CRUD/visualization client; backend owns all business logic
- Google Calendar OAuth with graceful degradation, native macOS notifications

**Construction method (frugal-fable):**
Delegated bounded slices to cheaper agents (Opus for backend, Sonnet for frontend) in parallel while retaining architecture ownership. Wrote API contract upfront, personally reviewed critical code (scheduler engine line-by-line, routers), ran full end-to-end verification (pytest suite, both servers live, API smoke tests, UI routing).

**Bugs found & fixed during review:**
1. Duplicate scheduling: rerunning day schedule after week schedule would double-book tasks already placed on other days
2. LLM hallucinating past due dates ("by Friday" → 2023-02-03); fixed by injecting today's date into prompt + hard-clamping past dates to null
3. Frontend app shell untouched Vite template; rebuilt with routing, React Query provider, full nav
4. Port 5173 held by VSCode; moved frontend to 5174

**Outcome:**
Working application ready to run (backend 8000, frontend 5174); all 20 engine tests passing; verified end-to-end task scheduling with priority ordering, busy-block avoidance, end-of-day rollover, LLM parsing, document Q&A, and notifications. Google Calendar integration optional (graceful fallback). Working hours default Mon–Fri 9–5.
