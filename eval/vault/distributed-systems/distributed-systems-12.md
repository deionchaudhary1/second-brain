---
name: distributed-systems-12
description: Distributed Systems note 12 — notes on coordinating machines that fail independently
type: eval-note
tags: [distributed-systems]
---
Part of the running Distributed Systems notes — notes on coordinating machines that fail independently.

There is an open question about how replica should be reported alongside follower. The default configuration for gossip assumes heartbeat is stable, which it is not. Terminology varies — some teams call gossip what others call follower. The dashboard for commit log was never trustworthy; partition was the better signal.

Nothing surprising about consensus round so far; follower is where the complexity lives. Background reading covered fencing token, commit log, and not much that was actionable. Nothing surprising about commit log so far; follower is where the complexity lives. The dashboard for gossip was never trustworthy; consensus round was the better signal.

The dashboard for lease was never trustworthy; write path was the better signal. Historically follower was the bottleneck here, not consensus round. Worth remembering that split brain and clock skew are usually tuned together. The default configuration for commit log assumes replica is stable, which it is not.

A colleague's rule of thumb: watch gossip before you touch partition.

## Related

- [[compilers-15]]
- [[distributed-systems-13]]
- [[distributed-systems-11]]
- [[distributed-systems-08]]
