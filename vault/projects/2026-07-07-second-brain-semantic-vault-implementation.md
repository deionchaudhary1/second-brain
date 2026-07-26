---
name: 2026-07-07-second-brain-semantic-vault-implementation
title: "Second Brain Semantic Vault Implementation"
date: "2026-07-07"
description: "Implemented a local semantic memory vault with graph expansion, SQLite+vec indexing, MCP server for Claude Code, and React force-graph viewer."
type: conversation
tags: ["semantic-search","mcp","knowledge-graph","local-llm"]
updated: 2026-07-07T06:22:31.853Z
sessionId: b243ac6e-ada6-433e-afd1-5331425e1207
---

## Implementation

Built second-brain: a graph-shaped memory vault with local semantic retrieval, exposed to Claude as an MCP tool. All code committed to [github.com/deionchaudhary1/second-brain](https://github.com/deionchaudhary1/second-brain).

**Architecture:**
- **Vault** (`vault/*.md`) — plain Markdown notes with frontmatter + [[wikilinks]]
- **Index layer** (`src/db.js`, `src/embed.js`, `src/indexer.js`) — SQLite + sqlite-vec for 768-dim embeddings, local Ollama `nomic-embed-text` (zero API cost), incremental reindex by content hash
- **Retrieval** (`src/retrieve.js`) — vector KNN seed search → BFS graph expansion (2 hops, decay by distance) → token-budget trim; callable as CLI and module
- **MCP server** (`mcp-server/index.js`) — exposes `search_memory(query, k?)` tool; registered with Claude Code (pending approval)
- **UI** (`ui/`) — Express API + React force-graph-2d viewer with click-to-inspect, query highlighting by hop distance (seed/1-hop/2-hop)

## Key decisions

**Orchestration:** Frugal-fable pattern — scaffolded critical paths directly (vault, DB schema, indexer, retrieval CLI), delegated bounded work (MCP to Sonnet, UI to Opus) by task complexity, verified each independently before moving on. Reduced token waste and redundant work while maintaining quality.

**Search:** Vector similarity + graph expansion for relevance + token efficiency, not full-vault scans. Seeds discovered via embedding distance, then BFS with hop-distance decay.

**Scope:** Deferred optional phase 6 (hook-based auto-suggest) until on-demand flow proven. Focused on core retrieval.

**Verification honesty:** Independently re-ran indexer, CLI, and MCP server. Verified API endpoints and production build. *Not verified:* on-screen graph rendering/interactions (no browser in environment) — fully testable locally via `npm run ui:api` + `npm run ui:dev`.

## Status

All phases from [[plans/INITIAL.md]] implemented and working. MCP server pending user approval. Project ready for use; local Ollama required for indexing/search.
