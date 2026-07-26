---
name: 2026-07-06-financial-ai-assistant-reflexion-loop
title: "Financial AI Assistant Architecture"
date: "2026-07-06"
description: "Built a four-stage financial recommendation system using Reflexion pattern with local LLM and factor-based lesson retrieval."
type: conversation
tags: ["reflexion","llm-agents","sqlite","factor-tagging","lesson-distillation"]
updated: 2026-07-06T23:02:33.129Z
sessionId: 116b6376-72fd-4d31-94ce-e8390d099f58
---

## What was built

Executed the plan from `plans/INITIAL.py` to create a financial AI assistant with four chained stages:
1. **Screening** — reads news feed, emits factor-tagged recommendations (LONG/SHORT/WATCH)
2. **Outcome Tracker** — after 30-day window, measures actual price move and writes LLM post-mortem
3. **Reflection** — groups (thesis, outcome) pairs by shared factors, distills confidence-scored lessons
4. **Recommender** — retrieves relevant lessons via factor overlap and cites them in new calls

All stages backed by SQLite store; uses local `llama3.1:8b` (Ollama) with deterministic fallbacks for offline runs.

## Key decisions & tradeoffs

**Reflexion-style learning through external memory**: The underlying model doesn't improve, but the lesson store does. More recommendations → more outcomes → reflection distills lessons → recommender retrieves and cites them. Demonstrated in demo: system downgraded hype stock (QNTM) to WATCH citing own losing hype record, went LONG on quality setup citing margin-expansion lesson.

**Retrieval as Jaccard overlap on factor tags** (not embeddings). Simpler and immediate, but won't surface conceptually similar lessons if tagged differently; lessons are append-only rather than revised, so contradictory evidence just adds new lessons alongside stale ones.

**Min support threshold** (`min_support=2`): Only factors observed ≥2 times generate lessons. Novel setups get no benefit from history yet.

## Outcome

- Full pipeline implemented, 32 tests passing (delegated to Sonnet agent, verified locally)
- Docs: README.md + history/INITIAL.md recording open-question decisions
- Pushed to private GitHub repo as `github.com/deionchaudhary1/financial-ai-assistant`
- Runs via `python3 -m fin_assistant demo`
- Data source currently synthetic seeded tickers; real feeds remain open work
