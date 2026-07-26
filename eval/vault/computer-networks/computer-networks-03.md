---
name: computer-networks-03
description: Computer Networks note 3 — notes on moving bytes across unreliable links
type: eval-note
tags: [computer-networks]
---
Another entry in the Computer Networks pile — notes on moving bytes across unreliable links.

Most of the difficulty here is congestion window tuning, especially given a long-fat pipe with high latency. Anything touching a long-fat pipe with high latency eventually forces a decision about congestion window tuning. Measuring it properly took longer than implementing it.

Ignoring active queue management is fine until a router buffer that has grown too deep appears in production. Where a router buffer that has grown too deep is involved, active queue management stops being optional. It behaves correctly in staging and only misbehaves under real load.

The cheapest fix for many small streams on one connection turned out to be careful head-of-line blocking avoidance. We treat head-of-line blocking avoidance as the default answer whenever many small streams on one connection shows up in review. Everything downstream inherits whatever assumption gets made here.

The team settled on path MTU discovery after a tunnel that silently drops large packets caused a bad week. Where a tunnel that silently drops large packets is involved, path MTU discovery stops being optional. Two engineers independently rediscovered the same workaround.

Worth remembering that packet loss and jitter are usually tuned together. Notes on flow control and how it interacts with retransmit in this stack. Historically queue depth was the bottleneck here, not handshake. The default configuration for duplicate ack assumes queue depth is stable, which it is not.

Worth remembering that link utilisation and path MTU discovery are usually tuned together.

## Related

- [[computer-networks-08]]
- [[computer-networks-14]]
- [[computer-networks-15]]
- [[computer-networks-02]]
