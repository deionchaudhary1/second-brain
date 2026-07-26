---
name: 2026-07-04-local-agentic-task-scheduler
title: "Agentic Task Scheduler Design"
date: "2026-07-04"
description: "Personal assistant that auto-schedules tasks into time blocks using local LLM, with priorities and notifications."
type: conversation
tags: ["scheduling","llm","productivity","personal-assistant"]
updated: 2026-07-04T08:07:50.194Z
sessionId: 3e220c4f-0cc3-49a8-ae2b-7fe85ac9c0ca
---

## Overview

An agentic personal assistant that auto-schedules tasks into time-blocked days/weeks. Respects existing calendar commitments and generates optimized schedules based on task priorities.

## Core features

- **Task input & prioritization**: Add tasks with high/medium/low priority; support document uploads for additional context
- **Schedule-aware time blocking**: Reads existing calendar commitments, generates conflict-free time blocks
- **Local LLM inference**: Uses llama3.1 via Ollama (offline, no external API costs)
- **Task notifications**: Alerts user when it's time to switch to the next task
- **Daily review & carryover**: Check off completed tasks; incomplete tasks auto-reschedule to later days based on priority

## Key decisions

**Local-first architecture**: Running llama3.1:8b locally via Ollama avoids external API dependencies and costs. All processing stays on-device.

**Phased implementation**: Phase 1 focuses on core data model, manual task CRUD, and scheduling engine with unit tests. Notification backends and calendar integrations defer to later phases.

## Status

Plan formalized and documented. Ready to begin Phase 1 (data model + scheduler + tests) when approved.
