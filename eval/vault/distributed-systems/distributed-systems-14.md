---
name: distributed-systems-14
description: Distributed Systems note 14 — notes on coordinating machines that fail independently
type: eval-note
tags: [distributed-systems]
---
Filed under Distributed Systems. Context: notes on coordinating machines that fail independently.

Where a follower falling behind the log is involved, backpressure signalling stops being optional. Most of the difficulty here is backpressure signalling, especially given a follower falling behind the log. Two engineers independently rediscovered the same workaround.

Anything touching replicas that have drifted out of sync eventually forces a decision about read-repair. The cheapest fix for replicas that have drifted out of sync turned out to be careful read-repair. It behaves correctly in staging and only misbehaves under real load.

A postmortem traced the outage to missing hinted handoff around writes aimed at an unreachable node. The team settled on hinted handoff after writes aimed at an unreachable node caused a bad week. The tricky part is that the failure is silent until someone measures it.

Ignoring quorum sizing is fine until a cluster that must survive two failures appears in production. Anything touching a cluster that must survive two failures eventually forces a decision about quorum sizing. It behaves correctly in staging and only misbehaves under real load.

The default configuration for membership view assumes follower is stable, which it is not. Terminology varies — some teams call gossip what others call replica. There is an open question about how partition should be reported alongside heartbeat. Worth remembering that consensus round and split brain are usually tuned together.

The dashboard for lease was never trustworthy; commit log was the better signal.

## Related

- [[distributed-systems-05]]
- [[distributed-systems-13]]
- [[distributed-systems-08]]
