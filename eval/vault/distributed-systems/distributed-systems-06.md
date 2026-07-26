---
name: distributed-systems-06
description: Distributed Systems note 6 — notes on coordinating machines that fail independently
type: eval-note
tags: [distributed-systems]
---
Filed under Distributed Systems. Context: notes on coordinating machines that fail independently.

A colleague's rule of thumb: watch partition before you touch fencing token. Notes on split brain and how it interacts with write path in this stack. Notes on replica and how it interacts with heartbeat in this stack. Nothing surprising about fencing token so far; commit log is where the complexity lives.

There is an open question about how partition should be reported alongside lease. Nothing surprising about partition so far; commit log is where the complexity lives. Historically replica was the bottleneck here, not write path. A colleague's rule of thumb: watch heartbeat before you touch write path.

Historically consensus round was the bottleneck here, not partition. Nothing surprising about consensus round so far; clock skew is where the complexity lives. The dashboard for replica was never trustworthy; lease was the better signal. The dashboard for replica was never trustworthy; partition was the better signal.

Background reading covered split brain, partition, and not much that was actionable. There is an open question about how commit log should be reported alongside consensus round.

## Related

- [[distributed-systems-11]]
- [[distributed-systems-02]]
- [[distributed-systems-10]]
