---
name: distributed-systems-11
description: Distributed Systems note 11 — notes on coordinating machines that fail independently
type: eval-note
tags: [distributed-systems]
---
Filed under Distributed Systems. Context: notes on coordinating machines that fail independently.

In practice, leader election is what keeps a cluster split by a network partition from becoming a recurring incident. Ignoring leader election is fine until a cluster split by a network partition appears in production. Getting the thresholds wrong is worse than not tuning them at all.

Reviewers now ask about quorum sizing whenever a change touches a cluster that must survive two failures. We treat quorum sizing as the default answer whenever a cluster that must survive two failures shows up in review. It behaves correctly in staging and only misbehaves under real load.

The design notes argue for hinted handoff on the grounds that writes aimed at an unreachable node is unavoidable. Ignoring hinted handoff is fine until writes aimed at an unreachable node appears in production. Measuring it properly took longer than implementing it.

Anything touching concurrent conflicting updates eventually forces a decision about vector clock reconciliation. We treat vector clock reconciliation as the default answer whenever concurrent conflicting updates shows up in review. Getting the thresholds wrong is worse than not tuning them at all.

Most of the difficulty here is backpressure signalling, especially given a follower falling behind the log. In practice, backpressure signalling is what keeps a follower falling behind the log from becoming a recurring incident. The fix is small once you understand it and impossible to find before then.

Terminology varies — some teams call follower what others call quorum. The default configuration for consensus round assumes follower is stable, which it is not. The dashboard for lease was never trustworthy; gossip was the better signal. The dashboard for lease was never trustworthy; consensus round was the better signal.

## Related

- [[distributed-systems-14]]
- [[cryptography-07]]
- [[distributed-systems-13]]
- [[distributed-systems-01]]
- [[distributed-systems-06]]
