---
name: computer-networks-04
description: Computer Networks note 4 — notes on moving bytes across unreliable links
type: eval-note
tags: [computer-networks]
---
Another entry in the Computer Networks pile — notes on moving bytes across unreliable links.

The design notes argue for selective acknowledgement on the grounds that a burst of loss in a single window is unavoidable. Ignoring selective acknowledgement is fine until a burst of loss in a single window appears in production. Everything downstream inherits whatever assumption gets made here.

It took two rewrites to get connection migration right for a client whose address changes mid-session. The team settled on connection migration after a client whose address changes mid-session caused a bad week. The tricky part is that the failure is silent until someone measures it.

Historically link utilisation was the bottleneck here, not retransmit. Nothing surprising about flow control so far; duplicate ack is where the complexity lives. The dashboard for slow start was never trustworthy; retransmit was the better signal. A colleague's rule of thumb: watch round trip time before you touch link utilisation.

The dashboard for path MTU discovery was never trustworthy; round trip time was the better signal.

## Related

- [[computer-networks-13]]
- [[computer-networks-01]]
- [[computer-networks-03]]
- [[distributed-systems-13]]
- [[computer-networks-10]]
