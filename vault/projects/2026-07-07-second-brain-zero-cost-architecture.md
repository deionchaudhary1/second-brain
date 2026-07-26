---
name: 2026-07-07-second-brain-zero-cost-architecture
title: "Second-brain Zero-cost Architecture Confirmed"
date: "2026-07-07"
description: "Confirmed that second-brain is explicitly designed for zero-cost operation using local models and tools, with clear warnings about future embedding API swaps."
type: conversation
tags: ["cost","architecture","embeddings","design","second-brain"]
updated: 2026-07-07T02:12:41.674Z
sessionId: ae670c18-7c9e-4224-aad9-5a054405a1c1
---

## Second-brain: Zero-cost architecture confirmed

The second-brain app is designed with zero financial cost as a core constraint:

**Free components:**
- Storage: plain Markdown files
- Embeddings: local model via [[Ollama]] (`nomic-embed-text`), no API calls
- Vector search: SQLite + `sqlite-vec`, local file-based
- MCP server: local subprocess → local SQLite
- UI: local React app + local API
- Claude Code agent usage billed under existing Claude plan, not per-project

**Critical design decision:** The architecture explicitly picks local embeddings to avoid API cost at scale. Indexing runs frequently, so swap to an API-based embedding model (e.g., OpenAI) would incur recurring per-call charges — a tempting but costly future trap.

**Implication:** Cost efficiency isn't accidental; it's the default path and a feature of the design. Any performance optimization involving external APIs must weigh cost against benefit.
