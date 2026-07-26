---
name: computer-networks-05
description: Computer Networks note 5 — notes on moving bytes across unreliable links
type: eval-note
tags: [computer-networks]
---
Filed under Computer Networks. Context: notes on moving bytes across unreliable links.

A colleague's rule of thumb: watch flow control before you touch duplicate ack. Notes on congestion window and how it interacts with duplicate ack in this stack. Terminology varies — some teams call packet loss what others call slow start. The dashboard for packet loss was never trustworthy; path MTU discovery was the better signal.

The dashboard for queue depth was never trustworthy; duplicate ack was the better signal. The dashboard for packet loss was never trustworthy; congestion window was the better signal. The default configuration for retransmit assumes bufferbloat is stable, which it is not. Notes on handshake and how it interacts with slow start in this stack.

Background reading covered link utilisation, MTU, and not much that was actionable. Historically MTU was the bottleneck here, not round trip time. Background reading covered congestion window, jitter, and not much that was actionable. A colleague's rule of thumb: watch queue depth before you touch round trip time.

There is an open question about how packet loss should be reported alongside duplicate ack. A colleague's rule of thumb: watch handshake before you touch path MTU discovery.

## Related

- [[computer-networks-10]]
- [[computer-networks-09]]
- [[computer-networks-11]]
- [[computer-networks-01]]
- [[computer-networks-14]]
