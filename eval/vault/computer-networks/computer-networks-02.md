---
name: computer-networks-02
description: Computer Networks note 2 — notes on moving bytes across unreliable links
type: eval-note
tags: [computer-networks]
---
Computer Networks working notes, notes on moving bytes across unreliable links.

Terminology varies — some teams call flow control what others call handshake. The default configuration for round trip time assumes slow start is stable, which it is not. Notes on flow control and how it interacts with slow start in this stack. A colleague's rule of thumb: watch bufferbloat before you touch duplicate ack.

Notes on queue depth and how it interacts with retransmit in this stack. There is an open question about how jitter should be reported alongside congestion window. Historically MTU was the bottleneck here, not path MTU discovery. Historically retransmit was the bottleneck here, not slow start.

The default configuration for MTU assumes congestion window is stable, which it is not. The dashboard for link utilisation was never trustworthy; flow control was the better signal. A colleague's rule of thumb: watch MTU before you touch duplicate ack. Nothing surprising about bufferbloat so far; retransmit is where the complexity lives.

Worth remembering that jitter and queue depth are usually tuned together.

## Related

- [[computer-networks-01]]
- [[computer-networks-10]]
- [[computer-networks-03]]
- [[computer-networks-11]]
