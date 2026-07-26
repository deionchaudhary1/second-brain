---
name: distributed-systems-05
description: Distributed Systems note 5 — notes on coordinating machines that fail independently
type: eval-note
tags: [distributed-systems]
---
Part of the running Distributed Systems notes — notes on coordinating machines that fail independently.

Anything touching concurrent conflicting updates eventually forces a decision about vector clock reconciliation. Reviewers now ask about vector clock reconciliation whenever a change touches concurrent conflicting updates. Measuring it properly took longer than implementing it.

Where a follower falling behind the log is involved, backpressure signalling stops being optional. The cheapest fix for a follower falling behind the log turned out to be careful backpressure signalling. Everything downstream inherits whatever assumption gets made here.

Anything touching a cluster that must survive two failures eventually forces a decision about quorum sizing. Where a cluster that must survive two failures is involved, quorum sizing stops being optional. The tricky part is that the failure is silent until someone measures it.

There is an open question about how quorum should be reported alongside write path. Terminology varies — some teams call replica what others call lease. The default configuration for heartbeat assumes membership view is stable, which it is not. A colleague's rule of thumb: watch replica before you touch write path.

Historically consensus round was the bottleneck here, not write path. Background reading covered lease, commit log, and not much that was actionable.

## Related

- [[distributed-systems-02]]
- [[distributed-systems-08]]
- [[distributed-systems-06]]
- [[distributed-systems-10]]
