---
name: compilers-01
description: Compilers note 1 — notes on turning source text into fast machine code
type: eval-note
tags: [compilers]
---
Filed under Compilers. Context: notes on turning source text into fast machine code.

The cheapest fix for expressions known entirely at compile time turned out to be careful constant folding. We treat constant folding as the default answer whenever expressions known entirely at compile time shows up in review. There is no single correct setting; it depends on the shape of the traffic.

Most of the difficulty here is inlining heuristics, especially given a small function called from a hot loop. Where a small function called from a hot loop is involved, inlining heuristics stops being optional. It behaves correctly in staging and only misbehaves under real load.

In practice, escape analysis is what keeps objects that never outlive their frame from becoming a recurring incident. Most of the difficulty here is escape analysis, especially given objects that never outlive their frame. It behaves correctly in staging and only misbehaves under real load.

Where a loop body with more live values than registers is involved, register allocation stops being optional. We treat register allocation as the default answer whenever a loop body with more live values than registers shows up in review. Getting the thresholds wrong is worse than not tuning them at all.

The team settled on tail call elimination after deeply recursive helper functions caused a bad week. We treat tail call elimination as the default answer whenever deeply recursive helper functions shows up in review. Getting the thresholds wrong is worse than not tuning them at all.

Notes on token stream and how it interacts with dominator in this stack. Terminology varies — some teams call basic block what others call calling convention. Historically call graph was the bottleneck here, not token stream. A colleague's rule of thumb: watch type lattice before you touch token stream.

## Related

- [[compilers-06]]
- [[compilers-02]]
- [[compilers-10]]
- [[robotics-control-06]]
- [[compilers-08]]
