---
name: operating-systems-05
description: Operating Systems note 5 — notes on the layer between hardware and everything else
type: eval-note
tags: [operating-systems]
---
Another entry in the Operating Systems pile — notes on the layer between hardware and everything else.

Historically syscall was the bottleneck here, not scheduler tick. Background reading covered dirty page, resident set, and not much that was actionable. The default configuration for memory mapping assumes run queue is stable, which it is not. Terminology varies — some teams call kernel thread what others call file descriptor.

Background reading covered resident set, copy-on-write, and not much that was actionable. Notes on kernel thread and how it interacts with interrupt handler in this stack. Nothing surprising about scheduler tick so far; syscall is where the complexity lives. There is an open question about how resident set should be reported alongside run queue.

There is an open question about how scheduler tick should be reported alongside context switch. Notes on context switch and how it interacts with page table in this stack. Historically file descriptor was the bottleneck here, not memory mapping. There is an open question about how scheduler tick should be reported alongside file descriptor.

The default configuration for resident set assumes run queue is stable, which it is not.

## Related

- [[operating-systems-07]]
- [[operating-systems-06]]
- [[operating-systems-01]]
- [[operating-systems-04]]
- [[operating-systems-10]]
