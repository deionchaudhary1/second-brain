---
name: 2026-07-06-finance-ai-project-architecture
title: "Finance-AI Architecture Evaluation"
date: "2026-07-06"
description: "Evaluation of finance-AI project architectures for interview roles, with decision on agentic-memory vs fine-tuning for feedback loops."
type: conversation
tags: ["finance","agents","rag","architecture","learning"]
updated: 2026-07-06T22:06:42.402Z
sessionId: d28ce431-d9ad-4182-b164-ad4ffb186c9d
---

**Finance-AI project exploration for interview preparation.**

Evaluated three architectures:
1. **Credit card recommender** (Plaid transactions → spending profile → card ranking) — solid product, thin AI layer
2. **RAG over SEC filings** (document retrieval + chatbot) — good scope + infrastructure signal for SWE roles
3. **Multi-agent equity research assistant** (supervisor orchestrator → fundamentals/news/technicals specialists → synthesizer) — strongest AI signal (retrieval quality, hallucination handling, agent design)

**Critical decision: learning from outcome feedback**

User proposed "learns smarter over time" by tracking stock recommendation outcomes. Naive approach (fine-tune on price feedback) fails because:
- One outcome ≠ reasoning validation (stock moves are noisy)
- Fine-tuning requires hundreds/thousands of labeled examples
- High risk of overfitting spurious correlations

Better approach: [[agentic-memory]] / [[in-context-learning]] pattern
- Store structured text: thesis → outcome → learned lesson
- Retrieve past lessons via [[RAG]] when generating new recommendations
- Model weights stay frozen; only *context* evolves
- Debuggable, cheap, production-standard, honest about what's learnable from small samples

This design shows understanding of [[fine-tuning-tradeoffs]] and [[feedback-loops]] — a key signal for AI roles.

**Outcome**: Multi-agent equity research assistant selected as target build; can scope down to RAG-only or credit card recommender if time-constrained.
