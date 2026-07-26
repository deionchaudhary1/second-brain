---
name: 2026-07-01-prompt-imizer-output-fix
title: "Fixed Prompt Optimizer Output Bug"
date: "2026-07-01"
description: "Fixed a bug in prompt-optimizer that prevented outputting the best mutated prompt."
type: conversation
tags: ["prompt-optimization","bug-fix","mutation-based-optimization"]
updated: 2026-07-01T00:56:03.664Z
sessionId: 84443a0a-282b-43f7-87b0-c2c8dce42627
---

## Fixed prompt-imizer output bug

The prompt optimizer in ai-agent-playground (`prompt-imizer/main.py`) was crashing on line 84 when trying to output the best prompt. The code attempted `sorted_data[0].key`, which failed because the data structure doesn't have a `.key` attribute.

### The fix
Replaced the broken attribute access with `list(sorted_data.keys())[-1]` to retrieve the highest-scoring prompt from an ascending-sorted dictionary.

### Result
The tool now successfully outputs the best prompt (score 0.8):
> "What would a renowned life coach say is the most effective approach for someone to cultivate unshakeable confidence? Please provide five actionable strategies."

This was a mutation of the original:
> "What is the best way in which someone can be more confident. Please list 5 ways."

### Key insight
The optimizer improved the prompt by:
1. **Persona framing** — added "renowned life coach" authority figure
2. **Stronger language** — "unshakeable confidence" vs. generic "more confident"; "actionable strategies" vs. plain "ways"

This shows [[prompt-engineering]] through mutation-based optimization works by making prompts more specific, authoritative, and vivid — not just tweaking grammar.
