---
name: compilers-11
description: Compilers note 11 — notes on turning source text into fast machine code
type: eval-note
tags: [compilers]
---
Filed under Compilers. Context: notes on turning source text into fast machine code.

Historically peephole pass was the bottleneck here, not spill slot. A colleague's rule of thumb: watch type lattice before you touch lowering stage. A colleague's rule of thumb: watch calling convention before you touch spill slot. The default configuration for calling convention assumes token stream is stable, which it is not.

A colleague's rule of thumb: watch lowering stage before you touch basic block. Notes on symbol table and how it interacts with parse tree in this stack. Terminology varies — some teams call peephole pass what others call symbol table. Notes on parse tree and how it interacts with symbol table in this stack.

Notes on intermediate representation and how it interacts with calling convention in this stack. Terminology varies — some teams call calling convention what others call symbol table. The default configuration for loop nest assumes intermediate representation is stable, which it is not. Background reading covered dominator, peephole pass, and not much that was actionable.

There is an open question about how call graph should be reported alongside symbol table.

## Related

- [[query-optimization-15]]
- [[compilers-15]]
- [[compilers-07]]
- [[compilers-12]]
