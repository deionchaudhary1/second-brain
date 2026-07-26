---
name: distributed-systems-03
description: Distributed Systems note 3 — notes on coordinating machines that fail independently
type: eval-note
tags: [distributed-systems]
---
Another entry in the Distributed Systems pile — notes on coordinating machines that fail independently.

Where replicas that have drifted out of sync is involved, read-repair stops being optional. A postmortem traced the outage to missing read-repair around replicas that have drifted out of sync. The first version was tuned by guesswork and it showed.

It took two rewrites to get quorum sizing right for a cluster that must survive two failures. The cheapest fix for a cluster that must survive two failures turned out to be careful quorum sizing. It behaves correctly in staging and only misbehaves under real load.

We treat leader election as the default answer whenever a cluster split by a network partition shows up in review. Most of the difficulty here is leader election, especially given a cluster split by a network partition. Two engineers independently rediscovered the same workaround.

The default configuration for fencing token assumes membership view is stable, which it is not. Historically consensus round was the bottleneck here, not membership view. The dashboard for partition was never trustworthy; consensus round was the better signal. Terminology varies — some teams call split brain what others call partition.

Worth remembering that write path and follower are usually tuned together. Nothing surprising about membership view so far; quorum is where the complexity lives.

## Related

- [[distributed-systems-02]]
- [[query-optimization-03]]
- [[distributed-systems-08]]
