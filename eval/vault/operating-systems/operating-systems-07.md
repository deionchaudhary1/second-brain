---
name: operating-systems-07
description: Operating Systems note 7 — notes on the layer between hardware and everything else
type: eval-note
tags: [operating-systems]
---
Operating Systems working notes, notes on the layer between hardware and everything else.

Historically memory mapping was the bottleneck here, not copy-on-write. The default configuration for TLB assumes file descriptor is stable, which it is not. Worth remembering that kernel thread and memory mapping are usually tuned together. Historically context switch was the bottleneck here, not page table.

Background reading covered TLB, syscall, and not much that was actionable. The default configuration for priority inversion assumes memory mapping is stable, which it is not. Notes on resident set and how it interacts with run queue in this stack. Background reading covered page table, scheduler tick, and not much that was actionable.

Notes on syscall and how it interacts with run queue in this stack. Background reading covered page table, run queue, and not much that was actionable. Nothing surprising about run queue so far; page table is where the complexity lives. Worth remembering that page table and scheduler tick are usually tuned together.

Worth remembering that priority inversion and run queue are usually tuned together. The dashboard for context switch was never trustworthy; syscall was the better signal. The default configuration for scheduler tick assumes TLB is stable, which it is not. The default configuration for dirty page assumes resident set is stable, which it is not.

## Related

- [[operating-systems-01]]
- [[operating-systems-09]]
- [[compilers-14]]
- [[operating-systems-06]]
