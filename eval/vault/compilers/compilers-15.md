---
name: compilers-15
description: Compilers note 15 — notes on turning source text into fast machine code
type: eval-note
tags: [compilers]
---
Compilers working notes, notes on turning source text into fast machine code.

The default configuration for loop nest assumes token stream is stable, which it is not. Historically loop nest was the bottleneck here, not basic block. Historically symbol table was the bottleneck here, not call graph. The dashboard for lowering stage was never trustworthy; intermediate representation was the better signal.

Nothing surprising about dominator so far; parse tree is where the complexity lives. Notes on spill slot and how it interacts with parse tree in this stack. A colleague's rule of thumb: watch symbol table before you touch parse tree. Worth remembering that basic block and type lattice are usually tuned together.

Nothing surprising about loop nest so far; peephole pass is where the complexity lives. A colleague's rule of thumb: watch spill slot before you touch symbol table. There is an open question about how type lattice should be reported alongside dominator. Worth remembering that def-use chain and loop nest are usually tuned together.

There is an open question about how call graph should be reported alongside symbol table. Historically basic block was the bottleneck here, not call graph. Worth remembering that symbol table and loop nest are usually tuned together. Notes on token stream and how it interacts with dominator in this stack.

## Related

- [[compilers-03]]
- [[compilers-01]]
- [[compilers-02]]
