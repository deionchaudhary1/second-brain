---
name: 2026-07-07-document-mcp-registration-with-claude-code
title: "MCP Registration with Claude Code"
date: "2026-07-07"
description: "Documented concrete steps to register the second-brain MCP server with Claude Code."
type: conversation
tags: ["mcp","integration","documentation","claude-code"]
updated: 2026-07-07T01:48:06.706Z
sessionId: a51af53f-600f-48ff-a426-46dfab76fa7e
---

## What was worked on

The second-brain project's plan mentioned MCP as the integration point for exposing semantic memory retrieval to Claude Code, but lacked concrete implementation steps. Added documentation to bridge this gap.

## Solution implemented

Created new subsection (4a) in the plan documenting:
- Implementation of the `search_memory` MCP tool interface
- Registration with `claude mcp add --scope project` (writes `.mcp.json`)
- Scope options: project-scoped, local (user machine), or global
- Verification via `claude mcp list` and `/mcp` command

## Why it matters

MCP registration is the mechanism that makes the vault's retrieval function accessible within Claude Code. Without clear documentation, users would need to reverse-engineer setup from source code. This documents the integration architecture: the same `retrieve()` function used by the web UI is exposed as a Claude Code tool via the MCP server.

## Current state

Users now have actionable, step-by-step guidance for wiring the vault into their Claude Code environment—from indexing through MCP registration to tool use.
