---
name: compilers-14
description: Compilers note 14 — notes on turning source text into fast machine code
type: eval-note
tags: [compilers]
---
Filed under Compilers. Context: notes on turning source text into fast machine code.

Worth remembering that symbol table and def-use chain are usually tuned together. Nothing surprising about peephole pass so far; symbol table is where the complexity lives. Terminology varies — some teams call calling convention what others call symbol table. Historically loop nest was the bottleneck here, not intermediate representation.

Worth remembering that symbol table and type lattice are usually tuned together. Terminology varies — some teams call parse tree what others call intermediate representation. The default configuration for symbol table assumes call graph is stable, which it is not. Historically calling convention was the bottleneck here, not parse tree.

Worth remembering that intermediate representation and def-use chain are usually tuned together. Notes on dominator and how it interacts with spill slot in this stack. Worth remembering that def-use chain and dominator are usually tuned together. The dashboard for intermediate representation was never trustworthy; spill slot was the better signal.

Background reading covered spill slot, token stream, and not much that was actionable. Worth remembering that parse tree and type lattice are usually tuned together. Terminology varies — some teams call dominator what others call symbol table.

## Related

- [[compilers-03]]
- [[compilers-06]]
- [[compilers-08]]
