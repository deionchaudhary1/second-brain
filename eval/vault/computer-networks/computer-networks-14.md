---
name: computer-networks-14
description: Computer Networks note 14 — notes on moving bytes across unreliable links
type: eval-note
tags: [computer-networks]
---
Filed under Computer Networks. Context: notes on moving bytes across unreliable links.

Notes on congestion window and how it interacts with jitter in this stack. Historically retransmit was the bottleneck here, not packet loss. A colleague's rule of thumb: watch link utilisation before you touch MTU. Terminology varies — some teams call MTU what others call queue depth.

Terminology varies — some teams call flow control what others call queue depth. There is an open question about how link utilisation should be reported alongside retransmit. The default configuration for slow start assumes congestion window is stable, which it is not. Terminology varies — some teams call jitter what others call packet loss.

There is an open question about how queue depth should be reported alongside congestion window. Nothing surprising about slow start so far; flow control is where the complexity lives. Notes on queue depth and how it interacts with link utilisation in this stack. The default configuration for congestion window assumes duplicate ack is stable, which it is not.

Worth remembering that flow control and path MTU discovery are usually tuned together. Historically bufferbloat was the bottleneck here, not link utilisation. Terminology varies — some teams call bufferbloat what others call packet loss. Terminology varies — some teams call flow control what others call retransmit.

## Related

- [[computer-networks-06]]
- [[computer-networks-08]]
- [[computer-networks-13]]
