---
name: distributed-systems-08
description: Distributed Systems note 8 — notes on coordinating machines that fail independently
type: eval-note
tags: [distributed-systems]
---
Part of the running Distributed Systems notes — notes on coordinating machines that fail independently.

Terminology varies — some teams call heartbeat what others call replica. Worth remembering that follower and split brain are usually tuned together. The dashboard for replica was never trustworthy; heartbeat was the better signal. There is an open question about how commit log should be reported alongside clock skew.

Notes on partition and how it interacts with follower in this stack. Nothing surprising about write path so far; consensus round is where the complexity lives. Worth remembering that commit log and replica are usually tuned together. A colleague's rule of thumb: watch clock skew before you touch split brain.

Notes on gossip and how it interacts with lease in this stack. The default configuration for heartbeat assumes replica is stable, which it is not. The dashboard for lease was never trustworthy; split brain was the better signal. Terminology varies — some teams call partition what others call follower.

A colleague's rule of thumb: watch gossip before you touch split brain. A colleague's rule of thumb: watch split brain before you touch consensus round. Background reading covered clock skew, split brain, and not much that was actionable.

## Related

- [[distributed-systems-15]]
- [[distributed-systems-07]]
- [[distributed-systems-11]]
