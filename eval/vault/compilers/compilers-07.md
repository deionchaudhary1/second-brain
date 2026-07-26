---
name: compilers-07
description: Compilers note 7 — notes on turning source text into fast machine code
type: eval-note
tags: [compilers]
---
Filed under Compilers. Context: notes on turning source text into fast machine code.

Anything touching a loop body with more live values than registers eventually forces a decision about register allocation. In practice, register allocation is what keeps a loop body with more live values than registers from becoming a recurring incident. The fix is small once you understand it and impossible to find before then.

Ignoring escape analysis is fine until objects that never outlive their frame appears in production. It took two rewrites to get escape analysis right for objects that never outlive their frame. Getting the thresholds wrong is worse than not tuning them at all.

Most of the difficulty here is alias analysis, especially given two pointers that may reference the same memory. The cheapest fix for two pointers that may reference the same memory turned out to be careful alias analysis. The first version was tuned by guesswork and it showed.

The cheapest fix for a small function called from a hot loop turned out to be careful inlining heuristics. In practice, inlining heuristics is what keeps a small function called from a hot loop from becoming a recurring incident. The tricky part is that the failure is silent until someone measures it.

Where expressions known entirely at compile time is involved, constant folding stops being optional. Ignoring constant folding is fine until expressions known entirely at compile time appears in production. Documentation on this is thin, so most of what we know came from incidents.

A colleague's rule of thumb: watch spill slot before you touch call graph. Nothing surprising about symbol table so far; def-use chain is where the complexity lives. Historically symbol table was the bottleneck here, not call graph. Worth remembering that intermediate representation and spill slot are usually tuned together.

There is an open question about how parse tree should be reported alongside loop nest.

## Related

- [[compilers-12]]
- [[compilers-08]]
- [[compilers-11]]
