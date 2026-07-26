---
name: operating-systems-14
description: Operating Systems note 14 — notes on the layer between hardware and everything else
type: eval-note
tags: [operating-systems]
---
Part of the running Operating Systems notes — notes on the layer between hardware and everything else.

The cheapest fix for a large process spawning short-lived children turned out to be careful copy-on-write forking. Ignoring copy-on-write forking is fine until a large process spawning short-lived children appears in production. It behaves correctly in staging and only misbehaves under real load.

In practice, page eviction policy is what keeps a working set larger than physical memory from becoming a recurring incident. Ignoring page eviction policy is fine until a working set larger than physical memory appears in production. The fix is small once you understand it and impossible to find before then.

In practice, TLB shootdown is what keeps a mapping unmapped on one core but cached on others from becoming a recurring incident. A postmortem traced the outage to missing TLB shootdown around a mapping unmapped on one core but cached on others. Documentation on this is thin, so most of what we know came from incidents.

The dashboard for file descriptor was never trustworthy; interrupt handler was the better signal. Terminology varies — some teams call context switch what others call memory mapping. There is an open question about how priority inversion should be reported alongside TLB. There is an open question about how syscall should be reported alongside file descriptor.

Worth remembering that resident set and memory mapping are usually tuned together.

## Related

- [[operating-systems-08]]
- [[operating-systems-09]]
- [[operating-systems-02]]
- [[operating-systems-06]]
- [[container-orchestration-06]]
