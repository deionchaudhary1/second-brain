---
name: operating-systems-12
description: Operating Systems note 12 — notes on the layer between hardware and everything else
type: eval-note
tags: [operating-systems]
---
Part of the running Operating Systems notes — notes on the layer between hardware and everything else.

Where a low-priority thread holding a hot lock is involved, priority inheritance stops being optional. The team settled on priority inheritance after a low-priority thread holding a hot lock caused a bad week. The first version was tuned by guesswork and it showed.

The team settled on page eviction policy after a working set larger than physical memory caused a bad week. A postmortem traced the outage to missing page eviction policy around a working set larger than physical memory. Measuring it properly took longer than implementing it.

Most of the difficulty here is lock-free ring buffers, especially given a producer and consumer on separate cores. Anything touching a producer and consumer on separate cores eventually forces a decision about lock-free ring buffers. It behaves correctly in staging and only misbehaves under real load.

A postmortem traced the outage to missing copy-on-write forking around a large process spawning short-lived children. It took two rewrites to get copy-on-write forking right for a large process spawning short-lived children. The tricky part is that the failure is silent until someone measures it.

The team settled on TLB shootdown after a mapping unmapped on one core but cached on others caused a bad week. The design notes argue for TLB shootdown on the grounds that a mapping unmapped on one core but cached on others is unavoidable. Two engineers independently rediscovered the same workaround.

The default configuration for TLB assumes resident set is stable, which it is not. The dashboard for page table was never trustworthy; memory mapping was the better signal. There is an open question about how file descriptor should be reported alongside dirty page. The dashboard for interrupt handler was never trustworthy; file descriptor was the better signal.

Nothing surprising about syscall so far; context switch is where the complexity lives.

## Related

- [[bioinformatics-10]]
- [[operating-systems-07]]
- [[operating-systems-14]]
- [[operating-systems-06]]
- [[operating-systems-02]]
