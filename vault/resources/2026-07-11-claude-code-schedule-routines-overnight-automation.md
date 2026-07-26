---
name: 2026-07-11-claude-code-schedule-routines-overnight-automation
title: "Claude Code Routines and Automation"
date: "2026-07-11"
description: "Reference guide on Claude Code Routines (/schedule) for unattended autonomous work and cloud-hosted execution."
type: conversation
tags: ["claude-code","automation","routines","scheduling"]
updated: 2026-07-11T07:05:37.074Z
sessionId: 65724f4c-6e58-4c0b-a588-afd568a5607f
---

## Clarification: /auto is not a slash command

`/auto` is a **permission mode**, not a command. Access via `Shift+Tab` (CLI) or `--permission-mode auto`. Auto mode skips per-action permission prompts (a safety classifier reviews instead) but still requires the local machine/terminal to stay open. It cannot run unattended.

## Running tasks overnight: local processes won't survive laptop sleep

Any local Claude Code process (`/auto`, headless `-p`, desktop scheduled tasks, `/loop`) requires your computer to stay awake. For true overnight autonomous execution, use [[Routines]] instead.

## Routines (/schedule) — cloud-hosted autonomous work

**Setup:** `/schedule daily PR review at 9am` (CLI, natural language times in local timezone) or `claude.ai/code/routines` (web form: name, prompt, GitHub repos, environment, triggers).

**Execution context:**
- Runs on Anthropic-managed cloud infra (survives laptop sleep/offline)
- Clones repo at default branch, pushes to `claude/`-prefixed branches by default
- No permission prompts during execution; all configured connectors/skills available
- Network: "Trusted" environment (package registries + common dev domains)

**Triggers:** Scheduled (cron, min 1-hour intervals; presets like daily/weekly), API (HTTP POST), or GitHub events (PR/release with optional filters).

**Billing:** Draws from normal subscription usage; daily cap per account; one-off runs bypass daily cap but consume usage.

**Key limits:** Min 1-hour frequency; green status only indicates infrastructure success, not task success (open transcript to verify outcome).

## When to use what

Use **Routines** for: overnight DSA grinding, nightly project progress, automated PR reviews, or any unattended repeatable task. Use **headless auto mode** for one-off autonomous runs when your machine is available.
