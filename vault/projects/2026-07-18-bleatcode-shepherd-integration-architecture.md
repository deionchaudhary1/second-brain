---
name: 2026-07-18-bleatcode-shepherd-integration-architecture
title: "BleatCode and Shepherd Integration Architecture"
date: "2026-07-18"
description: "Architectural documentation for BleatCode (live-coding station app) and its integration with Shepherd (competition system)."
type: conversation
tags: ["bleatcode","shepherd","pie2","architecture","live-coding"]
updated: 2026-07-18T00:37:33.299Z
sessionId: b38f2ebb-d038-4970-8ba0-159b63682d44
---

## BleatCode Architecture

BleatCode is the live-coding challenge station app running on each of four competition laptops with three main components:

1. **server.py** — Stateless message bridge between YDL (Shepherd's message bus) and browser via Socket.IO
2. **main.js** — Per-station state: shuffled challenge queue, match timer, skips, score (in one-element arrays for PyScript reference mutation)
3. **script.py** — In-browser autograder via PyScript that `exec`s student code in a browser Python interpreter and runs matching `test_<name>` functions. Student code never touches a server.

## Shepherd ↔ BleatCode Integration

YDL topology: Shepherd subscribes to `SHEPHERD` target; all four BleatCode stations share the `LIVE` target and filter by `team` field in payload.

### Key seams

1. **Challenge data split** — Content lives in Shepherd's `live/q.csv` (parsed by `live_coding.py`), but test implementations live in bleatcode's script.py. Adding a challenge requires editing both files plus updating `LIVE_CODING_COUNT` in shepherd.py.

2. **Self-healing handshake** — Stations report `LIVE_FOUR_SHEEP_STATE(fetched)` and Shepherd resends challenge content to any late-joining station, ensuring consistency even if a laptop connects after the match begins.

## Documentation approach

Created two files: `bleatcode/ARCHITECTURE.md` (component overview) and `SHEPHERD-BLEATCODE.md` (integration, message reference, sequence diagram). Both include clickable `file:line` links to source code; integration doc cross-references existing Shepherd ARCHITECTURE.md files to avoid duplication.

The in-browser autograding design eliminates network latency and server load during matches—critical for competition responsiveness. The split challenge data is a known coordination cost when adding new challenges.
