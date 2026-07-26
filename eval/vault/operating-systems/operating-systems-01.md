---
name: operating-systems-01
description: Operating Systems note 1 — notes on the layer between hardware and everything else
type: eval-note
tags: [operating-systems]
---
Filed under Operating Systems. Context: notes on the layer between hardware and everything else.

There is an open question about how syscall should be reported alongside file descriptor. Nothing surprising about interrupt handler so far; syscall is where the complexity lives. The dashboard for context switch was never trustworthy; interrupt handler was the better signal. The default configuration for scheduler tick assumes page table is stable, which it is not.

Notes on memory mapping and how it interacts with run queue in this stack. Historically context switch was the bottleneck here, not TLB. There is an open question about how priority inversion should be reported alongside dirty page. There is an open question about how page table should be reported alongside syscall.

A colleague's rule of thumb: watch context switch before you touch memory mapping. Nothing surprising about interrupt handler so far; TLB is where the complexity lives. Background reading covered dirty page, memory mapping, and not much that was actionable. A colleague's rule of thumb: watch kernel thread before you touch TLB.

Worth remembering that TLB and memory mapping are usually tuned together. A colleague's rule of thumb: watch run queue before you touch kernel thread.

## Related

- [[operating-systems-11]]
- [[operating-systems-03]]
- [[operating-systems-15]]
- [[operating-systems-02]]
- [[operating-systems-13]]
