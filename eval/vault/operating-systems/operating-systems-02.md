---
name: operating-systems-02
description: Operating Systems note 2 — notes on the layer between hardware and everything else
type: eval-note
tags: [operating-systems]
---
Operating Systems working notes, notes on the layer between hardware and everything else.

A postmortem traced the outage to missing lock-free ring buffers around a producer and consumer on separate cores. The team settled on lock-free ring buffers after a producer and consumer on separate cores caused a bad week. The tricky part is that the failure is silent until someone measures it.

We treat copy-on-write forking as the default answer whenever a large process spawning short-lived children shows up in review. Ignoring copy-on-write forking is fine until a large process spawning short-lived children appears in production. The tricky part is that the failure is silent until someone measures it.

The design notes argue for TLB shootdown on the grounds that a mapping unmapped on one core but cached on others is unavoidable. We treat TLB shootdown as the default answer whenever a mapping unmapped on one core but cached on others shows up in review. Everything downstream inherits whatever assumption gets made here.

A postmortem traced the outage to missing page eviction policy around a working set larger than physical memory. Reviewers now ask about page eviction policy whenever a change touches a working set larger than physical memory. The first version was tuned by guesswork and it showed.

The team settled on io scheduling fairness after one process starving the others of disk caused a bad week. We treat io scheduling fairness as the default answer whenever one process starving the others of disk shows up in review. Two engineers independently rediscovered the same workaround.

A postmortem traced the outage to missing priority inheritance around a low-priority thread holding a hot lock. Reviewers now ask about priority inheritance whenever a change touches a low-priority thread holding a hot lock. Everything downstream inherits whatever assumption gets made here.

Nothing surprising about priority inversion so far; context switch is where the complexity lives. The dashboard for run queue was never trustworthy; kernel thread was the better signal. Historically interrupt handler was the bottleneck here, not copy-on-write. The dashboard for priority inversion was never trustworthy; memory mapping was the better signal.

## Related

- [[operating-systems-08]]
- [[operating-systems-13]]
- [[frontend-rendering-12]]
