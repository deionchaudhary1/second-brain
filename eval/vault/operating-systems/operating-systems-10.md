---
name: operating-systems-10
description: Operating Systems note 10 — notes on the layer between hardware and everything else
type: eval-note
tags: [operating-systems]
---
Operating Systems working notes, notes on the layer between hardware and everything else.

We treat TLB shootdown as the default answer whenever a mapping unmapped on one core but cached on others shows up in review. In practice, TLB shootdown is what keeps a mapping unmapped on one core but cached on others from becoming a recurring incident. The tricky part is that the failure is silent until someone measures it.

Anything touching a working set larger than physical memory eventually forces a decision about page eviction policy. The cheapest fix for a working set larger than physical memory turned out to be careful page eviction policy. It behaves correctly in staging and only misbehaves under real load.

Anything touching a low-priority thread holding a hot lock eventually forces a decision about priority inheritance. The design notes argue for priority inheritance on the grounds that a low-priority thread holding a hot lock is unavoidable. Documentation on this is thin, so most of what we know came from incidents.

It took two rewrites to get copy-on-write forking right for a large process spawning short-lived children. The cheapest fix for a large process spawning short-lived children turned out to be careful copy-on-write forking. Measuring it properly took longer than implementing it.

Background reading covered copy-on-write, dirty page, and not much that was actionable. Historically syscall was the bottleneck here, not dirty page. Historically file descriptor was the bottleneck here, not page table. There is an open question about how syscall should be reported alongside file descriptor.

## Related

- [[operating-systems-02]]
- [[operating-systems-07]]
- [[operating-systems-13]]
