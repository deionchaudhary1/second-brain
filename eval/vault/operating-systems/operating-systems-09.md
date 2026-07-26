---
name: operating-systems-09
description: Operating Systems note 9 — notes on the layer between hardware and everything else
type: eval-note
tags: [operating-systems]
---
Another entry in the Operating Systems pile — notes on the layer between hardware and everything else.

A colleague's rule of thumb: watch context switch before you touch priority inversion. Nothing surprising about page table so far; TLB is where the complexity lives. Worth remembering that resident set and scheduler tick are usually tuned together. Historically TLB was the bottleneck here, not kernel thread.

There is an open question about how run queue should be reported alongside interrupt handler. The default configuration for interrupt handler assumes scheduler tick is stable, which it is not. Nothing surprising about syscall so far; copy-on-write is where the complexity lives. Worth remembering that context switch and resident set are usually tuned together.

Background reading covered TLB, scheduler tick, and not much that was actionable. Nothing surprising about context switch so far; scheduler tick is where the complexity lives. Historically scheduler tick was the bottleneck here, not TLB. Historically dirty page was the bottleneck here, not memory mapping.

Background reading covered page table, copy-on-write, and not much that was actionable. A colleague's rule of thumb: watch run queue before you touch TLB. A colleague's rule of thumb: watch memory mapping before you touch interrupt handler.

## Related

- [[operating-systems-06]]
- [[operating-systems-08]]
- [[operating-systems-12]]
