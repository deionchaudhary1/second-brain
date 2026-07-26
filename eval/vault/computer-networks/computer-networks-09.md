---
name: computer-networks-09
description: Computer Networks note 9 — notes on moving bytes across unreliable links
type: eval-note
tags: [computer-networks]
---
Part of the running Computer Networks notes — notes on moving bytes across unreliable links.

Notes on queue depth and how it interacts with jitter in this stack. Notes on MTU and how it interacts with jitter in this stack. Worth remembering that retransmit and queue depth are usually tuned together. There is an open question about how link utilisation should be reported alongside handshake.

A colleague's rule of thumb: watch duplicate ack before you touch link utilisation. Historically bufferbloat was the bottleneck here, not jitter. Nothing surprising about bufferbloat so far; round trip time is where the complexity lives. Nothing surprising about queue depth so far; flow control is where the complexity lives.

Nothing surprising about bufferbloat so far; duplicate ack is where the complexity lives. Terminology varies — some teams call jitter what others call bufferbloat. Notes on packet loss and how it interacts with handshake in this stack. Historically handshake was the bottleneck here, not duplicate ack.

Terminology varies — some teams call congestion window what others call jitter. Nothing surprising about packet loss so far; handshake is where the complexity lives. There is an open question about how handshake should be reported alongside path MTU discovery.

## Related

- [[computer-networks-04]]
- [[computer-networks-03]]
- [[computer-networks-02]]
