---
name: compilers-03
description: Compilers note 3 — notes on turning source text into fast machine code
type: eval-note
tags: [compilers]
---
Compilers working notes, notes on turning source text into fast machine code.

Anything touching two pointers that may reference the same memory eventually forces a decision about alias analysis. The cheapest fix for two pointers that may reference the same memory turned out to be careful alias analysis. Documentation on this is thin, so most of what we know came from incidents.

The team settled on escape analysis after objects that never outlive their frame caused a bad week. The design notes argue for escape analysis on the grounds that objects that never outlive their frame is unavoidable. Documentation on this is thin, so most of what we know came from incidents.

Anything touching deeply recursive helper functions eventually forces a decision about tail call elimination. It took two rewrites to get tail call elimination right for deeply recursive helper functions. The first version was tuned by guesswork and it showed.

The design notes argue for constant folding on the grounds that expressions known entirely at compile time is unavoidable. Anything touching expressions known entirely at compile time eventually forces a decision about constant folding. There is no single correct setting; it depends on the shape of the traffic.

Anything touching a loop body with more live values than registers eventually forces a decision about register allocation. Ignoring register allocation is fine until a loop body with more live values than registers appears in production. The tricky part is that the failure is silent until someone measures it.

There is an open question about how parse tree should be reported alongside spill slot. The dashboard for peephole pass was never trustworthy; spill slot was the better signal. Terminology varies — some teams call symbol table what others call token stream. Worth remembering that loop nest and parse tree are usually tuned together.

Terminology varies — some teams call def-use chain what others call lowering stage. Nothing surprising about call graph so far; peephole pass is where the complexity lives.

## Related

- [[compilers-15]]
- [[compilers-05]]
- [[compilers-04]]
- [[compilers-11]]
- [[compilers-12]]
