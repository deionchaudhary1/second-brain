---
name: 2026-07-11-paper-reader-persistent-memory
title: "Paper Reader Persistent Memory"
date: "2026-07-11"
description: "Built paper-reader interactive document workspace with persistent concept memory that auto-annotates papers with explanations for previously misunderstood terms."
type: conversation
tags: ["rag","document-processing","memory-system","local-llm"]
updated: 2026-07-12T21:35:03.892Z
sessionId: f2070400-4d63-49f7-aa58-18a162d09868
---

Built paper-reader, an interactive AI document workspace app using local Ollama (llama3.1:8b inference, nomic-embed-text embeddings). Split-pane UI: PDF viewer on left with selectable text; AI chat on right. Highlighting text triggers quick actions (Explain/Summarize/Define/Ask); free-form questions use RAG over document chunks with clickable page citations.

**Phase 1 (foundational):** Next.js + React, SQLite backend. Uploads extract and embed PDFs in ~2s per 15-page document.

**Phase 2 (persistent memory):** Tracks concepts user struggles with across documents. After each chat response, background LLM pass extracts weak concepts (e.g., "mitosis" / biology topic) into `memory_concepts` table, deduplicated by embedding similarity. On new upload, annotation pass lexically matches remembered terms in the paper, discovers topically-related terms via embeddings, and generates passage-grounded explanations.

**Key decisions:**

- **Local-only inference:** Zero cost, works offline. 8B model is quality ceiling, but single-file change to swap larger Ollama model or Claude API later.
- **Memory surfaces:** Collapsible Reading Guide card (primary, reuses citation-scroll) + inline amber highlights on PDF with hover tooltips (react-pdf customTextRenderer). Discovered highlights imperfect across PDF spans, so guide is the reliable surface.
- **Bibliography filter:** Semantic matching over-annotated reference sections. Added lexical filter to exclude bibliographies from annotation matching.
- **Implementation:** Built directly (feature tightly coupled to existing files; delegation overhead exceeds savings).

**Outcome:** End-to-end verified with real papers (Attention, BERT). Concepts correctly learned from confused questions and applied to new documents. Code clean (tsc/eslint/next build pass); pushed to GitHub private repo (single commit).
