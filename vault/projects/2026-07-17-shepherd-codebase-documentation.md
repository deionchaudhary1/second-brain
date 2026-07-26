---
name: 2026-07-17-shepherd-codebase-documentation
title: "Shepherd Codebase Documentation"
date: "2026-07-17"
description: "Comprehensive documentation of shepherd codebase with focus on YDL message bus architecture and patterns."
type: conversation
tags: ["shepherd","documentation","ydl","architecture","message-bus"]
updated: 2026-07-18T00:09:56.868Z
sessionId: c33879df-dcf3-47fb-bc2f-12bcf9c91356
---

Created three complementary documentation files for the shepherd robotics codebase, each serving a different audience:

**Files created:**
- **ARCHITECTURE.md**: Technical deep-dive with 4 mermaid diagrams (process topology, state machine, message round-trip, score-polling loop) and file map. Targets engineers familiar with distributed systems.
- **ARCHITECTURE-SIMPLE.md**: Simplified version using running analogies (YDL = group chat, shepherd = referee, sensors = roll call). Includes 3 simplified diagrams and "one match, start to finish" narrative.
- **YDL.md**: Focused documentation on the message bus itself. Verified by reading actual ~300-line ydl library source, not guessed. Covers the mental model, three building blocks (Client, header decorator, Handler), real usage patterns from the repo, full end-to-end trace with sequence diagram, and gotchas.

**Key architectural insight discovered and documented:**
YDL has one universal send pattern but three receive patterns:
1. Handler + handle() dispatch (shepherd, sensors)
2. Manual tuple inspection (whack_a_mole, live_coding)
3. Relay to browser/external (server.py → JavaScript)

Clarified the correct message flow: header function formats tuple first → send transmits → receiver's handler fires the registered function. This corrects the intuitive-but-wrong assumption that send triggers formatting.

**Decision rationale:**
- Tiered docs approach needed because same system explanation works differently for different readers (beginner vs. maintainer vs. deep-dive)
- Read actual YDL library rather than inferring from usage to ensure accuracy and catch real implementation details (e.g., fire-and-forget semantics, JSON-only args)
- Documented three receive patterns explicitly because codebase uses all three and variation is easy to miss

**Pre-existing issue flagged:** sensors_config.py:63-68 has malformed `walls` list (missing commas), noted in all three docs but not fixed per user deference.
