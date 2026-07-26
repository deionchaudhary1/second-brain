---
name: computer-networks-07
description: Computer Networks note 7 — notes on moving bytes across unreliable links
type: eval-note
tags: [computer-networks]
---
Part of the running Computer Networks notes — notes on moving bytes across unreliable links.

Anything touching a tunnel that silently drops large packets eventually forces a decision about path MTU discovery. Ignoring path MTU discovery is fine until a tunnel that silently drops large packets appears in production. There is no single correct setting; it depends on the shape of the traffic.

A postmortem traced the outage to missing head-of-line blocking avoidance around many small streams on one connection. The cheapest fix for many small streams on one connection turned out to be careful head-of-line blocking avoidance. Getting the thresholds wrong is worse than not tuning them at all.

Where a long-fat pipe with high latency is involved, congestion window tuning stops being optional. The cheapest fix for a long-fat pipe with high latency turned out to be careful congestion window tuning. Everything downstream inherits whatever assumption gets made here.

The default configuration for congestion window assumes path MTU discovery is stable, which it is not. Nothing surprising about MTU so far; round trip time is where the complexity lives. Background reading covered MTU, duplicate ack, and not much that was actionable. Background reading covered round trip time, packet loss, and not much that was actionable.

There is an open question about how packet loss should be reported alongside queue depth. Terminology varies — some teams call round trip time what others call flow control.

## Related

- [[computer-networks-06]]
- [[computer-networks-05]]
- [[computer-networks-12]]
- [[computer-networks-03]]
