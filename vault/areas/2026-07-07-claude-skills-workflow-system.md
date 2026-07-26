---
name: 2026-07-07-claude-skills-workflow-system
title: "Claude Skills Workflow System Established"
date: "2026-07-07"
description: "Codified recurring workflow patterns into reusable skills and established a token-efficient system for sharing Fable 5's coding methodology across models."
type: conversation
tags: ["claude-code","skills","workflow","tooling"]
updated: 2026-07-07T17:49:13.137Z
sessionId: fd8b0d94-58c0-4081-ba16-74ef794580d2
---

Analyzed full prompt history across all projects and distilled five recurring workflow patterns into registered skills in `~/.claude/skills/`: `/formalize-plan` (turn rough ideas into `plans/INITIAL.md`), `/feature-plan` (plan extensions into `plans/<FEATURE>.md`), `/plan-review` (review or edit plans), `/project-ideas` (brainstorm portfolio projects), and `/cost-check` (enumerate free tiers and usage triggers).

Then extracted [[coding-method]] and [[orchestration]] (multi-model delegation thinking) into two additional skills, making seven total. Each skill loads only its one-line description per session (~50 tokens per skill); full content loads on-demand when the skill's trigger condition is met.

**Key decision**: Avoid inlining THINKING.md and CODING.md files directly into `~/.claude/CLAUDE.md`, which would cost 2,500+ tokens per session regardless of relevance. Instead:
- Convert them to skills (lazy-load by description)
- Add pointer lines to `~/.claude/CLAUDE.md` as a safety net for weaker models
- Keep .md files as human-readable references

Result: Established `~/.claude/CLAUDE.md` (first time) with per-session overhead of ~170 tokens for all seven skill descriptions plus pointers. Full methodology files load only during actual coding/delegation work. All models can now follow Fable 5's discipline without token waste, by reading a skill on demand.

**State**: System is operational. Seven skills registered. INSTRUCTION.md, THINKING.md, CODING.md, and CODING.md serve as reference; global CLAUDE.md triggers skill loads automatically.
