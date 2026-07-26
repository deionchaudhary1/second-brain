---
name: operating-systems-04
description: Operating Systems note 4 — notes on the layer between hardware and everything else
type: eval-note
tags: [operating-systems]
---
Operating Systems working notes, notes on the layer between hardware and everything else.

It took two rewrites to get io scheduling fairness right for one process starving the others of disk. The design notes argue for io scheduling fairness on the grounds that one process starving the others of disk is unavoidable. The tricky part is that the failure is silent until someone measures it.

A postmortem traced the outage to missing TLB shootdown around a mapping unmapped on one core but cached on others. Most of the difficulty here is TLB shootdown, especially given a mapping unmapped on one core but cached on others. The first version was tuned by guesswork and it showed.

It took two rewrites to get lock-free ring buffers right for a producer and consumer on separate cores. The cheapest fix for a producer and consumer on separate cores turned out to be careful lock-free ring buffers. Two engineers independently rediscovered the same workaround.

Anything touching a working set larger than physical memory eventually forces a decision about page eviction policy. It took two rewrites to get page eviction policy right for a working set larger than physical memory. There is no single correct setting; it depends on the shape of the traffic.

Nothing surprising about copy-on-write so far; file descriptor is where the complexity lives. Terminology varies — some teams call syscall what others call interrupt handler. Background reading covered kernel thread, page table, and not much that was actionable. Historically copy-on-write was the bottleneck here, not file descriptor.

Background reading covered interrupt handler, dirty page, and not much that was actionable. Notes on context switch and how it interacts with TLB in this stack.

## Related

- [[operating-systems-11]]
- [[operating-systems-03]]
- [[operating-systems-01]]
- [[operating-systems-08]]
- [[operating-systems-02]]
