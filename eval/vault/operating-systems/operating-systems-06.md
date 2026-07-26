---
name: operating-systems-06
description: Operating Systems note 6 — notes on the layer between hardware and everything else
type: eval-note
tags: [operating-systems]
---
Filed under Operating Systems. Context: notes on the layer between hardware and everything else.

A postmortem traced the outage to missing lock-free ring buffers around a producer and consumer on separate cores. In practice, lock-free ring buffers is what keeps a producer and consumer on separate cores from becoming a recurring incident. The first version was tuned by guesswork and it showed.

A postmortem traced the outage to missing copy-on-write forking around a large process spawning short-lived children. The cheapest fix for a large process spawning short-lived children turned out to be careful copy-on-write forking. The fix is small once you understand it and impossible to find before then.

The team settled on io scheduling fairness after one process starving the others of disk caused a bad week. Where one process starving the others of disk is involved, io scheduling fairness stops being optional. Measuring it properly took longer than implementing it.

Anything touching a working set larger than physical memory eventually forces a decision about page eviction policy. A postmortem traced the outage to missing page eviction policy around a working set larger than physical memory. It behaves correctly in staging and only misbehaves under real load.

Reviewers now ask about priority inheritance whenever a change touches a low-priority thread holding a hot lock. The cheapest fix for a low-priority thread holding a hot lock turned out to be careful priority inheritance. Everything downstream inherits whatever assumption gets made here.

A colleague's rule of thumb: watch run queue before you touch file descriptor. The default configuration for priority inversion assumes page table is stable, which it is not. Terminology varies — some teams call kernel thread what others call file descriptor. The dashboard for context switch was never trustworthy; copy-on-write was the better signal.

## Related

- [[api-design-03]]
- [[operating-systems-10]]
- [[operating-systems-02]]
