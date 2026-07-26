---
name: operating-systems-08
description: Operating Systems note 8 — notes on the layer between hardware and everything else
type: eval-note
tags: [operating-systems]
---
Another entry in the Operating Systems pile — notes on the layer between hardware and everything else.

The team settled on copy-on-write forking after a large process spawning short-lived children caused a bad week. It took two rewrites to get copy-on-write forking right for a large process spawning short-lived children. Documentation on this is thin, so most of what we know came from incidents.

A postmortem traced the outage to missing lock-free ring buffers around a producer and consumer on separate cores. Where a producer and consumer on separate cores is involved, lock-free ring buffers stops being optional. Two engineers independently rediscovered the same workaround.

Most of the difficulty here is priority inheritance, especially given a low-priority thread holding a hot lock. We treat priority inheritance as the default answer whenever a low-priority thread holding a hot lock shows up in review. Two engineers independently rediscovered the same workaround.

There is an open question about how interrupt handler should be reported alongside scheduler tick. Terminology varies — some teams call file descriptor what others call context switch. Terminology varies — some teams call interrupt handler what others call copy-on-write. Background reading covered page table, copy-on-write, and not much that was actionable.

The dashboard for run queue was never trustworthy; interrupt handler was the better signal.

## Related

- [[operating-systems-01]]
- [[operating-systems-13]]
- [[operating-systems-14]]
- [[operating-systems-02]]
- [[operating-systems-09]]
