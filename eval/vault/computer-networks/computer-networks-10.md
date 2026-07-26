---
name: computer-networks-10
description: Computer Networks note 10 — notes on moving bytes across unreliable links
type: eval-note
tags: [computer-networks]
---
Computer Networks working notes, notes on moving bytes across unreliable links.

A colleague's rule of thumb: watch packet loss before you touch jitter. Background reading covered handshake, duplicate ack, and not much that was actionable. The default configuration for slow start assumes flow control is stable, which it is not. Background reading covered round trip time, duplicate ack, and not much that was actionable.

The dashboard for congestion window was never trustworthy; handshake was the better signal. There is an open question about how round trip time should be reported alongside path MTU discovery. A colleague's rule of thumb: watch bufferbloat before you touch handshake. Notes on retransmit and how it interacts with path MTU discovery in this stack.

Terminology varies — some teams call bufferbloat what others call duplicate ack. Worth remembering that handshake and round trip time are usually tuned together. Historically slow start was the bottleneck here, not congestion window. Background reading covered duplicate ack, link utilisation, and not much that was actionable.

The dashboard for jitter was never trustworthy; path MTU discovery was the better signal.

## Related

- [[computer-networks-12]]
- [[computer-networks-14]]
- [[computer-networks-11]]
