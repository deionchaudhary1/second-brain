---
name: 2026-07-08-code-map-visualization-cli
title: "Code Map CLI Visualization Tool"
date: "2026-07-08"
description: "Built code-map: interactive CLI for visualizing codebase dependencies as a force-directed graph."
type: conversation
tags: ["codebase-visualization","dependency-graph","typescript","react","cli-tool"]
updated: 2026-07-15T01:03:04.293Z
sessionId: fa7bdcae-ccd8-4a7b-bd4c-fe252004c7de
---

Built code-map: an interactive CLI tool for visualizing TypeScript/JavaScript codebase dependencies. Parses code with ts-morph to extract file-level imports and symbol-level call graphs, then renders them as an interactive force-directed graph via React.

**Architecture:** Local CLI tool (`code-map ./src`) spawns an Express server exposing `/api/graph` and `/api/symbols`. No external services or databases — all analysis runs locally. ts-morph handles gitignore-aware directory walking, index-file resolution, and extensionless import semantics.

**Key decisions:**
- *Static analysis only* — ts-morph reliably extracts explicit imports/exports and function calls. Dynamic calls and destructured imports don't generate edges; acceptable for Phase 1.
- *Force-directed rendering* — d3-force with collision detection; Phase 2 plans clustering for large repos (1k+ files) where layout becomes unreadable.
- *Work split via frugal-fable* — delegated analyzer and React UI builds to Sonnet agents (~115k tokens) while retaining schema, CLI, server, integration, and visual verification in main context.

**Redesign:** Rewrote nodes from circles to rounded-rectangle cards with folder-colored borders, basename labels, and directory prefix. Edges are arrows terminating at box boundaries (ray/box intersection). Added d3-force-3d collision force to prevent overlap.

**Verification:** End-to-end tested on code-map itself (19 files, 25 edges). Cycle detection validated against a hand-crafted fixture. Ran headless browser verification — no console errors, selection/zoom/side-panel all work.

**Published:** https://github.com/deionchaudhary1/code-map (private, `main` branch).

**Limitations:** Symbol detection static-only (no dynamic imports), large-repo scaling untested.
