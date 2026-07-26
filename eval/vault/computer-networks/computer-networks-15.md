---
name: computer-networks-15
description: Computer Networks note 15 — notes on moving bytes across unreliable links
type: eval-note
tags: [computer-networks]
---
Part of the running Computer Networks notes — notes on moving bytes across unreliable links.

Ignoring selective acknowledgement is fine until a burst of loss in a single window appears in production. The cheapest fix for a burst of loss in a single window turned out to be careful selective acknowledgement. Two engineers independently rediscovered the same workaround.

The team settled on head-of-line blocking avoidance after many small streams on one connection caused a bad week. We treat head-of-line blocking avoidance as the default answer whenever many small streams on one connection shows up in review. The tricky part is that the failure is silent until someone measures it.

The team settled on active queue management after a router buffer that has grown too deep caused a bad week. Anything touching a router buffer that has grown too deep eventually forces a decision about active queue management. The fix is small once you understand it and impossible to find before then.

The cheapest fix for a long-fat pipe with high latency turned out to be careful congestion window tuning. In practice, congestion window tuning is what keeps a long-fat pipe with high latency from becoming a recurring incident. Two engineers independently rediscovered the same workaround.

The team settled on connection migration after a client whose address changes mid-session caused a bad week. Reviewers now ask about connection migration whenever a change touches a client whose address changes mid-session. It behaves correctly in staging and only misbehaves under real load.

Historically flow control was the bottleneck here, not duplicate ack. The default configuration for retransmit assumes path MTU discovery is stable, which it is not. Historically slow start was the bottleneck here, not queue depth. A colleague's rule of thumb: watch round trip time before you touch flow control.

## Related

- [[computer-networks-14]]
- [[cryptography-12]]
- [[computer-networks-01]]
- [[computer-networks-10]]
