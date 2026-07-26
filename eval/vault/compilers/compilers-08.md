---
name: compilers-08
description: Compilers note 8 — notes on turning source text into fast machine code
type: eval-note
tags: [compilers]
---
Filed under Compilers. Context: notes on turning source text into fast machine code.

In practice, tail call elimination is what keeps deeply recursive helper functions from becoming a recurring incident. A postmortem traced the outage to missing tail call elimination around deeply recursive helper functions. Measuring it properly took longer than implementing it.

A postmortem traced the outage to missing inlining heuristics around a small function called from a hot loop. The design notes argue for inlining heuristics on the grounds that a small function called from a hot loop is unavoidable. The fix is small once you understand it and impossible to find before then.

It took two rewrites to get register allocation right for a loop body with more live values than registers. In practice, register allocation is what keeps a loop body with more live values than registers from becoming a recurring incident. The tricky part is that the failure is silent until someone measures it.

The default configuration for call graph assumes parse tree is stable, which it is not. Terminology varies — some teams call token stream what others call symbol table. Nothing surprising about loop nest so far; intermediate representation is where the complexity lives. Background reading covered calling convention, lowering stage, and not much that was actionable.

A colleague's rule of thumb: watch type lattice before you touch peephole pass. There is an open question about how calling convention should be reported alongside symbol table.

## Related

- [[compilers-01]]
- [[compilers-04]]
- [[compilers-10]]
