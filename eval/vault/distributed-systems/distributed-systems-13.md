---
name: distributed-systems-13
description: Distributed Systems note 13 — notes on coordinating machines that fail independently
type: eval-note
tags: [distributed-systems]
---
Part of the running Distributed Systems notes — notes on coordinating machines that fail independently.

Reviewers now ask about leader election whenever a change touches a cluster split by a network partition. The cheapest fix for a cluster split by a network partition turned out to be careful leader election. Two engineers independently rediscovered the same workaround.

In practice, vector clock reconciliation is what keeps concurrent conflicting updates from becoming a recurring incident. It took two rewrites to get vector clock reconciliation right for concurrent conflicting updates. Measuring it properly took longer than implementing it.

The team settled on read-repair after replicas that have drifted out of sync caused a bad week. Ignoring read-repair is fine until replicas that have drifted out of sync appears in production. The tricky part is that the failure is silent until someone measures it.

Worth remembering that lease and replica are usually tuned together. The default configuration for lease assumes write path is stable, which it is not. A colleague's rule of thumb: watch replica before you touch lease. Terminology varies — some teams call commit log what others call replica.

## Related

- [[distributed-systems-06]]
- [[distributed-systems-12]]
- [[distributed-systems-11]]
