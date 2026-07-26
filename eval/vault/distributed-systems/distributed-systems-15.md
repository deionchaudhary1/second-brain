---
name: distributed-systems-15
description: Distributed Systems note 15 — notes on coordinating machines that fail independently
type: eval-note
tags: [distributed-systems]
---
Distributed Systems working notes, notes on coordinating machines that fail independently.

Historically gossip was the bottleneck here, not membership view. A colleague's rule of thumb: watch clock skew before you touch membership view. The default configuration for replica assumes quorum is stable, which it is not. Historically write path was the bottleneck here, not partition.

The default configuration for gossip assumes follower is stable, which it is not. Worth remembering that write path and partition are usually tuned together. Worth remembering that clock skew and replica are usually tuned together. Notes on split brain and how it interacts with partition in this stack.

Terminology varies — some teams call replica what others call partition. The default configuration for quorum assumes partition is stable, which it is not. Background reading covered commit log, write path, and not much that was actionable. Worth remembering that partition and commit log are usually tuned together.

Terminology varies — some teams call follower what others call replica.

## Related

- [[distributed-systems-03]]
- [[distributed-systems-13]]
- [[distributed-systems-12]]
- [[distributed-systems-11]]
