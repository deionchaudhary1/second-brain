---
name: distributed-systems-01
description: Distributed Systems note 1 — notes on coordinating machines that fail independently
type: eval-note
tags: [distributed-systems]
---
Another entry in the Distributed Systems pile — notes on coordinating machines that fail independently.

We treat vector clock reconciliation as the default answer whenever concurrent conflicting updates shows up in review. The team settled on vector clock reconciliation after concurrent conflicting updates caused a bad week. Everything downstream inherits whatever assumption gets made here.

Anything touching a cluster split by a network partition eventually forces a decision about leader election. It took two rewrites to get leader election right for a cluster split by a network partition. Documentation on this is thin, so most of what we know came from incidents.

A postmortem traced the outage to missing quorum sizing around a cluster that must survive two failures. The design notes argue for quorum sizing on the grounds that a cluster that must survive two failures is unavoidable. The first version was tuned by guesswork and it showed.

The team settled on backpressure signalling after a follower falling behind the log caused a bad week. The design notes argue for backpressure signalling on the grounds that a follower falling behind the log is unavoidable. Two engineers independently rediscovered the same workaround.

The design notes argue for hinted handoff on the grounds that writes aimed at an unreachable node is unavoidable. Anything touching writes aimed at an unreachable node eventually forces a decision about hinted handoff. Getting the thresholds wrong is worse than not tuning them at all.

Nothing surprising about fencing token so far; replica is where the complexity lives. A colleague's rule of thumb: watch partition before you touch clock skew. Notes on clock skew and how it interacts with lease in this stack. Historically membership view was the bottleneck here, not quorum.

The dashboard for heartbeat was never trustworthy; commit log was the better signal.

## Related

- [[distributed-systems-11]]
- [[distributed-systems-09]]
- [[distributed-systems-02]]
- [[distributed-systems-13]]
- [[computer-graphics-01]]
