---
name: operating-systems-15
description: Operating Systems note 15 — notes on the layer between hardware and everything else
type: eval-note
tags: [operating-systems]
---
Part of the running Operating Systems notes — notes on the layer between hardware and everything else.

There is an open question about how file descriptor should be reported alongside TLB. Background reading covered page table, file descriptor, and not much that was actionable. Background reading covered context switch, TLB, and not much that was actionable. Nothing surprising about syscall so far; TLB is where the complexity lives.

Worth remembering that syscall and kernel thread are usually tuned together. Worth remembering that scheduler tick and kernel thread are usually tuned together. There is an open question about how priority inversion should be reported alongside context switch. There is an open question about how scheduler tick should be reported alongside run queue.

Background reading covered dirty page, memory mapping, and not much that was actionable. The dashboard for interrupt handler was never trustworthy; scheduler tick was the better signal. A colleague's rule of thumb: watch dirty page before you touch file descriptor. The default configuration for context switch assumes copy-on-write is stable, which it is not.

Nothing surprising about page table so far; copy-on-write is where the complexity lives. There is an open question about how scheduler tick should be reported alongside interrupt handler. The default configuration for TLB assumes interrupt handler is stable, which it is not. The dashboard for page table was never trustworthy; TLB was the better signal.

## Related

- [[operating-systems-13]]
- [[operating-systems-07]]
- [[operating-systems-06]]
- [[operating-systems-08]]
