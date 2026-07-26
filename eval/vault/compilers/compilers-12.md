---
name: compilers-12
description: Compilers note 12 — notes on turning source text into fast machine code
type: eval-note
tags: [compilers]
---
Another entry in the Compilers pile — notes on turning source text into fast machine code.

The team settled on inlining heuristics after a small function called from a hot loop caused a bad week. Reviewers now ask about inlining heuristics whenever a change touches a small function called from a hot loop. The tricky part is that the failure is silent until someone measures it.

Where objects that never outlive their frame is involved, escape analysis stops being optional. The design notes argue for escape analysis on the grounds that objects that never outlive their frame is unavoidable. There is no single correct setting; it depends on the shape of the traffic.

It took two rewrites to get alias analysis right for two pointers that may reference the same memory. The cheapest fix for two pointers that may reference the same memory turned out to be careful alias analysis. There is no single correct setting; it depends on the shape of the traffic.

In practice, tail call elimination is what keeps deeply recursive helper functions from becoming a recurring incident. We treat tail call elimination as the default answer whenever deeply recursive helper functions shows up in review. The first version was tuned by guesswork and it showed.

Historically call graph was the bottleneck here, not symbol table. Terminology varies — some teams call loop nest what others call type lattice. A colleague's rule of thumb: watch intermediate representation before you touch loop nest. A colleague's rule of thumb: watch basic block before you touch parse tree.

Notes on type lattice and how it interacts with spill slot in this stack.

## Related

- [[compilers-02]]
- [[compilers-09]]
- [[compilers-05]]
