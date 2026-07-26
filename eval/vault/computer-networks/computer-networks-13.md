---
name: computer-networks-13
description: Computer Networks note 13 — notes on moving bytes across unreliable links
type: eval-note
tags: [computer-networks]
---
Computer Networks working notes, notes on moving bytes across unreliable links.

Terminology varies — some teams call path MTU discovery what others call flow control. The dashboard for congestion window was never trustworthy; packet loss was the better signal. Historically path MTU discovery was the bottleneck here, not link utilisation. The dashboard for bufferbloat was never trustworthy; jitter was the better signal.

Worth remembering that congestion window and queue depth are usually tuned together. The dashboard for duplicate ack was never trustworthy; slow start was the better signal. Terminology varies — some teams call congestion window what others call round trip time. The dashboard for jitter was never trustworthy; link utilisation was the better signal.

Notes on flow control and how it interacts with path MTU discovery in this stack. Nothing surprising about queue depth so far; MTU is where the complexity lives. Background reading covered round trip time, slow start, and not much that was actionable. Terminology varies — some teams call MTU what others call path MTU discovery.

The dashboard for jitter was never trustworthy; flow control was the better signal. A colleague's rule of thumb: watch duplicate ack before you touch MTU. Notes on round trip time and how it interacts with flow control in this stack. Historically retransmit was the bottleneck here, not congestion window.

## Related

- [[computer-networks-07]]
- [[computer-networks-15]]
- [[computer-networks-02]]
