---
name: distributed-systems-02
description: Distributed Systems note 2 — notes on coordinating machines that fail independently
type: eval-note
tags: [distributed-systems]
---
Distributed Systems working notes, notes on coordinating machines that fail independently.

Ignoring read-repair is fine until replicas that have drifted out of sync appears in production. In practice, read-repair is what keeps replicas that have drifted out of sync from becoming a recurring incident. Two engineers independently rediscovered the same workaround.

Reviewers now ask about leader election whenever a change touches a cluster split by a network partition. The team settled on leader election after a cluster split by a network partition caused a bad week. The tricky part is that the failure is silent until someone measures it.

In practice, quorum sizing is what keeps a cluster that must survive two failures from becoming a recurring incident. Reviewers now ask about quorum sizing whenever a change touches a cluster that must survive two failures. Two engineers independently rediscovered the same workaround.

Ignoring backpressure signalling is fine until a follower falling behind the log appears in production. Reviewers now ask about backpressure signalling whenever a change touches a follower falling behind the log. The tricky part is that the failure is silent until someone measures it.

It took two rewrites to get hinted handoff right for writes aimed at an unreachable node. Where writes aimed at an unreachable node is involved, hinted handoff stops being optional. It behaves correctly in staging and only misbehaves under real load.

Where concurrent conflicting updates is involved, vector clock reconciliation stops being optional. In practice, vector clock reconciliation is what keeps concurrent conflicting updates from becoming a recurring incident. It behaves correctly in staging and only misbehaves under real load.

Background reading covered consensus round, lease, and not much that was actionable. Worth remembering that partition and write path are usually tuned together. Worth remembering that gossip and fencing token are usually tuned together. Background reading covered membership view, replica, and not much that was actionable.

## Related

- [[distributed-systems-01]]
- [[distributed-systems-14]]
- [[distributed-systems-04]]
