---
name: 2026-07-07-second-brain-architecture-mcp-integration
title: "Second Brain Architecture Design"
date: "2026-07-07"
description: "Designed a graph-shaped semantic memory vault with local retrieval, exposed to Claude Code via MCP to reduce token costs."
type: conversation
tags: ["mcp","rag","knowledge-graph","embedding","sqlite"]
updated: 2026-07-07T01:45:46.587Z
sessionId: 32735973-10d0-49a8-98b2-857c06a8f298
---

Defined architecture for a second-brain memory system: atomic notes stored as Markdown with YAML frontmatter (Obsidian-compatible), indexed into SQLite + sqlite-vec with local embeddings via `nomic-embed-text` (no API cost). Retrieval uses vector search to find seed nodes, then graph expansion (BFS 1–2 hops) to pull related notes by wikilink, ranked and trimmed to a token budget before injection.

**Key decision: on-demand/agentic retrieval.** Model calls a `search_memory` MCP tool explicitly when judging context is relevant—more token-efficient than auto-inject hooks, and leverages the model's own relevance judgment. MCP server registered in `.claude/settings.json` spawns as a subprocess running Node, exposing the search tool over stdio (no external API, purely local).

Phased build plan (formalized to `plans/INITIAL.md`):
1. Vault scaffold + frontmatter schema
2. Incremental indexer (watches vault, embeds changes, parses `[[links]]` into edges)
3. Retrieval function (vector search + graph expansion + budget trimming), tested as CLI
4. MCP server wrapper
5. Optional React force-graph UI with query highlighting

**Outcome:** Architecture validated and formalized; integration path clear via [[MCP]]. Ready to begin phase 1 implementation. Remaining work: decide on embedding infrastructure (Ollama vs. fastembed), finalize schema, build indexer.
