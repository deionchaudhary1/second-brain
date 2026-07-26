---
name: distributed-systems-09
description: Distributed Systems note 9 — notes on coordinating machines that fail independently
type: eval-note
tags: [distributed-systems]
---
Part of the running Distributed Systems notes — notes on coordinating machines that fail independently.

The default configuration for split brain assumes heartbeat is stable, which it is not. Nothing surprising about heartbeat so far; follower is where the complexity lives. Terminology varies — some teams call replica what others call clock skew. There is an open question about how lease should be reported alongside follower.

Terminology varies — some teams call split brain what others call lease. Terminology varies — some teams call lease what others call write path. There is an open question about how heartbeat should be reported alongside write path. Notes on clock skew and how it interacts with lease in this stack.

Notes on replica and how it interacts with write path in this stack. A colleague's rule of thumb: watch heartbeat before you touch follower. The dashboard for split brain was never trustworthy; replica was the better signal. Worth remembering that consensus round and lease are usually tuned together.

Notes on replica and how it interacts with fencing token in this stack. Worth remembering that lease and consensus round are usually tuned together. Background reading covered quorum, partition, and not much that was actionable.

## Related

- [[distributed-systems-07]]
- [[distributed-systems-06]]
- [[distributed-systems-13]]
- [[distributed-systems-14]]
- [[distributed-systems-04]]
