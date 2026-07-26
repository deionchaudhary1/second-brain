---
name: 2026-07-06-todo-app-simplification-and-mobile
title: "Simplified Todo App Architecture"
date: "2026-07-06"
description: "Planning documents and architectural decisions for simplifying a personal assistant to a single-page to-do app with mobile sync via PWA and Tailscale."
type: conversation
tags: ["todo-app","pwa","tailscale","planning"]
updated: 2026-07-06T20:14:10.532Z
sessionId: 40164ea4-680c-4325-bcc9-c5c875541255
---

Session focused on radically simplifying a personal assistant app: eliminated the complex scheduler entirely, leaving only a single-page to-do list with user-defined requirements (title, description, priority, due date) and clear deployment strategy.

**Architecture decisions:**
- **Single-page to-do**: Terminal aesthetic (dark monospace, brackets). Tasks auto-sort by priority→due-date. Three task lifecycles: `rollover` (default, persists until done), `continuous` (checkbox resets daily), `expire` (auto-deleted at midnight). Color-coded by priority (red/yellow/green). Completion via checkbox + strikethrough.
- **AI model use confined**: `/tasks/parse` endpoint extracts structured tasks from pasted free text via local Ollama 8B, with deterministic fallback (line-by-line split) if unreachable. No LLM involvement in ordering or lifecycle logic.
- **Deployment**: LaunchAgent (Mac, always-on backend) + PWA installed via browser ("Add to Dock") for app-like access without native app overhead.
- **Mobile sync**: PWA installs identically on iPhone; both devices hit the same REST backend/SQLite database. Tailscale private network (free tier) provides stable address for phone to reach Mac from anywhere—no public exposure, no auth layer needed.
- **Future feature**: daily arXiv digest sidebar (lazy catch-up fetch, truncated abstracts, no summarization).

Five planning documents written (TODO.md, PWA.md, TASK-CARE.md, PARSE.md, MOBILE.md) but implementation pending approval. Architecture settles on task-lifecycle pattern (lazy midnight checks) and confined AI use (parse only).
