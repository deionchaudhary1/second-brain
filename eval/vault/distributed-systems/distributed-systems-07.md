---
name: distributed-systems-07
description: Distributed Systems note 7 — notes on coordinating machines that fail independently
type: eval-note
tags: [distributed-systems]
---
Distributed Systems working notes, notes on coordinating machines that fail independently.

Reviewers now ask about vector clock reconciliation whenever a change touches concurrent conflicting updates. Where concurrent conflicting updates is involved, vector clock reconciliation stops being optional. There is no single correct setting; it depends on the shape of the traffic.

Most of the difficulty here is backpressure signalling, especially given a follower falling behind the log. Ignoring backpressure signalling is fine until a follower falling behind the log appears in production. Everything downstream inherits whatever assumption gets made here.

Reviewers now ask about leader election whenever a change touches a cluster split by a network partition. It took two rewrites to get leader election right for a cluster split by a network partition. It behaves correctly in staging and only misbehaves under real load.

It took two rewrites to get quorum sizing right for a cluster that must survive two failures. In practice, quorum sizing is what keeps a cluster that must survive two failures from becoming a recurring incident. Measuring it properly took longer than implementing it.

Terminology varies — some teams call split brain what others call gossip. A colleague's rule of thumb: watch partition before you touch write path. Historically fencing token was the bottleneck here, not replica. Worth remembering that commit log and lease are usually tuned together.

Background reading covered clock skew, replica, and not much that was actionable. The dashboard for lease was never trustworthy; replica was the better signal.

## Related

- [[distributed-systems-04]]
- [[distributed-systems-05]]
- [[distributed-systems-10]]
- [[distributed-systems-08]]
- [[distributed-systems-12]]
