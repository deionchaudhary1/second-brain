---
name: compilers-04
description: Compilers note 4 — notes on turning source text into fast machine code
type: eval-note
tags: [compilers]
---
Compilers working notes, notes on turning source text into fast machine code.

The design notes argue for register allocation on the grounds that a loop body with more live values than registers is unavoidable. In practice, register allocation is what keeps a loop body with more live values than registers from becoming a recurring incident. Documentation on this is thin, so most of what we know came from incidents.

The cheapest fix for deeply recursive helper functions turned out to be careful tail call elimination. The team settled on tail call elimination after deeply recursive helper functions caused a bad week. There is no single correct setting; it depends on the shape of the traffic.

The design notes argue for constant folding on the grounds that expressions known entirely at compile time is unavoidable. Anything touching expressions known entirely at compile time eventually forces a decision about constant folding. Getting the thresholds wrong is worse than not tuning them at all.

The team settled on escape analysis after objects that never outlive their frame caused a bad week. We treat escape analysis as the default answer whenever objects that never outlive their frame shows up in review. Two engineers independently rediscovered the same workaround.

Terminology varies — some teams call spill slot what others call peephole pass. There is an open question about how loop nest should be reported alongside peephole pass. Background reading covered type lattice, dominator, and not much that was actionable. Nothing surprising about def-use chain so far; intermediate representation is where the complexity lives.

Background reading covered dominator, def-use chain, and not much that was actionable. Nothing surprising about peephole pass so far; token stream is where the complexity lives.

## Related

- [[compilers-13]]
- [[audio-dsp-07]]
- [[compilers-09]]
