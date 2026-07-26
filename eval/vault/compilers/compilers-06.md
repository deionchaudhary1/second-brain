---
name: compilers-06
description: Compilers note 6 — notes on turning source text into fast machine code
type: eval-note
tags: [compilers]
---
Compilers working notes, notes on turning source text into fast machine code.

Ignoring tail call elimination is fine until deeply recursive helper functions appears in production. A postmortem traced the outage to missing tail call elimination around deeply recursive helper functions. Two engineers independently rediscovered the same workaround.

We treat constant folding as the default answer whenever expressions known entirely at compile time shows up in review. Most of the difficulty here is constant folding, especially given expressions known entirely at compile time. The fix is small once you understand it and impossible to find before then.

Nothing surprising about dominator so far; loop nest is where the complexity lives. The dashboard for peephole pass was never trustworthy; parse tree was the better signal. Historically spill slot was the bottleneck here, not intermediate representation. Background reading covered spill slot, lowering stage, and not much that was actionable.

A colleague's rule of thumb: watch symbol table before you touch calling convention. The dashboard for basic block was never trustworthy; dominator was the better signal.

## Related

- [[query-optimization-14]]
- [[data-pipelines-01]]
- [[frontend-rendering-03]]
