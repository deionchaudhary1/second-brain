---
name: operating-systems-11
description: Operating Systems note 11 — notes on the layer between hardware and everything else
type: eval-note
tags: [operating-systems]
---
Another entry in the Operating Systems pile — notes on the layer between hardware and everything else.

The team settled on priority inheritance after a low-priority thread holding a hot lock caused a bad week. Reviewers now ask about priority inheritance whenever a change touches a low-priority thread holding a hot lock. Everything downstream inherits whatever assumption gets made here.

Ignoring io scheduling fairness is fine until one process starving the others of disk appears in production. In practice, io scheduling fairness is what keeps one process starving the others of disk from becoming a recurring incident. Documentation on this is thin, so most of what we know came from incidents.

Where a working set larger than physical memory is involved, page eviction policy stops being optional. The design notes argue for page eviction policy on the grounds that a working set larger than physical memory is unavoidable. Everything downstream inherits whatever assumption gets made here.

It took two rewrites to get lock-free ring buffers right for a producer and consumer on separate cores. A postmortem traced the outage to missing lock-free ring buffers around a producer and consumer on separate cores. It behaves correctly in staging and only misbehaves under real load.

The design notes argue for copy-on-write forking on the grounds that a large process spawning short-lived children is unavoidable. We treat copy-on-write forking as the default answer whenever a large process spawning short-lived children shows up in review. Measuring it properly took longer than implementing it.

Terminology varies — some teams call page table what others call context switch. Background reading covered kernel thread, page table, and not much that was actionable. Background reading covered file descriptor, kernel thread, and not much that was actionable. Notes on run queue and how it interacts with page table in this stack.

Historically syscall was the bottleneck here, not resident set.

## Related

- [[operating-systems-01]]
- [[operating-systems-05]]
- [[computer-graphics-15]]
- [[operating-systems-04]]
- [[operating-systems-12]]
