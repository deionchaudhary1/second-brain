---
name: 2026-07-06-financial-ai-assistant-architecture-plan
title: "Financial AI Assistant Architecture Plan"
date: "2026-07-06"
description: "Formalized four-stage architecture for a financial AI assistant using agentic memory and self-critique to improve recommendations over time."
type: conversation
tags: ["financial","ai","agentic-memory","stocks","planning"]
updated: 2026-07-06T22:15:59.688Z
sessionId: a4aac113-2a91-4539-9014-504b528544c4
---

Formalized a four-stage architecture for a financial AI assistant that uses [[Reflexion]]-style agentic memory to improve recommendation quality via self-critique over episodic data.

**Architecture:**
1. **News/screening agent** — scans sources, surfaces candidate stocks with ticker, thesis, key factors, and date
2. **Outcome tracker** — records actual price changes and contextual factors N days/weeks after each recommendation
3. **Reflection agent** — periodically reviews past thesis→outcome pairs and writes structured lessons (e.g., "earnings-beat recommendations without margin context tended wrong; supply-chain-tied recommendations held up better")
4. **Recommender agent** — retrieves accumulated lessons as RAG context when generating new recommendations, explicitly citing past reasoning and its failures

**Key decision:** Implemented as [[agentic-memory]] / self-critique over episodic past reasoning, not naive retraining on price signals. The system learns by reviewing the gap between its own thesis and actual outcome, then cites this reasoning in future recommendations.

**Design:** Defined shared data contracts as dataclasses (`Recommendation`, `Outcome`, `Lesson`); stub agent classes with docstrings (design-first). Identified open questions: data sources, tracking windows, storage backend, reflection cadence.

**Status:** Plan formalized in `plans/INITIAL.py` with architecture and open questions. Next: resolve design questions before stage 1 implementation.
