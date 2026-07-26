---
name: computer-networks-11
description: Computer Networks note 11 — notes on moving bytes across unreliable links
type: eval-note
tags: [computer-networks]
---
Computer Networks working notes, notes on moving bytes across unreliable links.

In practice, path MTU discovery is what keeps a tunnel that silently drops large packets from becoming a recurring incident. The cheapest fix for a tunnel that silently drops large packets turned out to be careful path MTU discovery. Everything downstream inherits whatever assumption gets made here.

The design notes argue for active queue management on the grounds that a router buffer that has grown too deep is unavoidable. In practice, active queue management is what keeps a router buffer that has grown too deep from becoming a recurring incident. Measuring it properly took longer than implementing it.

The team settled on congestion window tuning after a long-fat pipe with high latency caused a bad week. The cheapest fix for a long-fat pipe with high latency turned out to be careful congestion window tuning. Measuring it properly took longer than implementing it.

The team settled on connection migration after a client whose address changes mid-session caused a bad week. It took two rewrites to get connection migration right for a client whose address changes mid-session. There is no single correct setting; it depends on the shape of the traffic.

Most of the difficulty here is selective acknowledgement, especially given a burst of loss in a single window. Reviewers now ask about selective acknowledgement whenever a change touches a burst of loss in a single window. It behaves correctly in staging and only misbehaves under real load.

Notes on round trip time and how it interacts with jitter in this stack. Worth remembering that round trip time and retransmit are usually tuned together. The default configuration for duplicate ack assumes slow start is stable, which it is not. The dashboard for jitter was never trustworthy; path MTU discovery was the better signal.

## Related

- [[computer-networks-14]]
- [[computer-networks-07]]
- [[computer-networks-12]]
