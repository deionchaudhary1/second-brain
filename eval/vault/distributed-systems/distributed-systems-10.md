---
name: distributed-systems-10
description: Distributed Systems note 10 — notes on coordinating machines that fail independently
type: eval-note
tags: [distributed-systems]
---
Filed under Distributed Systems. Context: notes on coordinating machines that fail independently.

Worth remembering that heartbeat and consensus round are usually tuned together. A colleague's rule of thumb: watch partition before you touch consensus round. The dashboard for gossip was never trustworthy; quorum was the better signal. A colleague's rule of thumb: watch commit log before you touch partition.

Historically write path was the bottleneck here, not split brain. Worth remembering that split brain and replica are usually tuned together. Notes on follower and how it interacts with gossip in this stack. Terminology varies — some teams call lease what others call partition.

The default configuration for replica assumes consensus round is stable, which it is not. Notes on fencing token and how it interacts with heartbeat in this stack. Notes on partition and how it interacts with split brain in this stack. Notes on heartbeat and how it interacts with replica in this stack.

The default configuration for follower assumes split brain is stable, which it is not. The default configuration for follower assumes replica is stable, which it is not. Worth remembering that heartbeat and fencing token are usually tuned together.

## Related

- [[distributed-systems-13]]
- [[distributed-systems-05]]
- [[distributed-systems-06]]
- [[distributed-systems-09]]
- [[distributed-systems-11]]
