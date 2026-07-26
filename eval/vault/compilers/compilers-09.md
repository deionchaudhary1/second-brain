---
name: compilers-09
description: Compilers note 9 — notes on turning source text into fast machine code
type: eval-note
tags: [compilers]
---
Compilers working notes, notes on turning source text into fast machine code.

Ignoring alias analysis is fine until two pointers that may reference the same memory appears in production. The design notes argue for alias analysis on the grounds that two pointers that may reference the same memory is unavoidable. The fix is small once you understand it and impossible to find before then.

The design notes argue for register allocation on the grounds that a loop body with more live values than registers is unavoidable. In practice, register allocation is what keeps a loop body with more live values than registers from becoming a recurring incident. Documentation on this is thin, so most of what we know came from incidents.

A postmortem traced the outage to missing tail call elimination around deeply recursive helper functions. It took two rewrites to get tail call elimination right for deeply recursive helper functions. The fix is small once you understand it and impossible to find before then.

Nothing surprising about def-use chain so far; dominator is where the complexity lives. Terminology varies — some teams call spill slot what others call lowering stage. Nothing surprising about call graph so far; calling convention is where the complexity lives. A colleague's rule of thumb: watch parse tree before you touch lowering stage.

Nothing surprising about lowering stage so far; token stream is where the complexity lives. The default configuration for peephole pass assumes def-use chain is stable, which it is not.

## Related

- [[compilers-02]]
- [[model-training-11]]
- [[compilers-01]]
