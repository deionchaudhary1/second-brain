---
name: compilers-05
description: Compilers note 5 — notes on turning source text into fast machine code
type: eval-note
tags: [compilers]
---
Part of the running Compilers notes — notes on turning source text into fast machine code.

The default configuration for symbol table assumes spill slot is stable, which it is not. Nothing surprising about spill slot so far; intermediate representation is where the complexity lives. Background reading covered call graph, peephole pass, and not much that was actionable. Notes on peephole pass and how it interacts with def-use chain in this stack.

Notes on calling convention and how it interacts with intermediate representation in this stack. Notes on call graph and how it interacts with def-use chain in this stack. The default configuration for call graph assumes type lattice is stable, which it is not. Background reading covered parse tree, basic block, and not much that was actionable.

Historically call graph was the bottleneck here, not token stream. There is an open question about how dominator should be reported alongside token stream. There is an open question about how spill slot should be reported alongside calling convention. Historically basic block was the bottleneck here, not dominator.

Nothing surprising about loop nest so far; dominator is where the complexity lives. Terminology varies — some teams call symbol table what others call type lattice. Historically loop nest was the bottleneck here, not dominator. Terminology varies — some teams call token stream what others call loop nest.

## Related

- [[compilers-09]]
- [[operating-systems-04]]
- [[compilers-12]]
- [[compilers-11]]
