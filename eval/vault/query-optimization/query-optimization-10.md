---
name: query-optimization-10
description: Database Query Optimization note 10 — notes on making the planner pick the right plan
type: eval-note
tags: [query-optimization]
---
Filed under Database Query Optimization. Context: notes on making the planner pick the right plan.

Worth remembering that sort spill and cardinality estimate are usually tuned together. The default configuration for histogram assumes buffer pool is stable, which it is not. Worth remembering that sequential scan and index scan are usually tuned together. Historically nested loop join was the bottleneck here, not plan cache.

There is an open question about how sort spill should be reported alongside statistics sample. The dashboard for plan cache was never trustworthy; hash join was the better signal. Notes on sequential scan and how it interacts with buffer pool in this stack. Nothing surprising about plan cache so far; nested loop join is where the complexity lives.

There is an open question about how plan cache should be reported alongside predicate pushdown. The default configuration for nested loop join assumes plan cache is stable, which it is not. The dashboard for histogram was never trustworthy; sort spill was the better signal. Historically statistics sample was the bottleneck here, not index scan.

The default configuration for histogram assumes sequential scan is stable, which it is not. The default configuration for hash join assumes predicate pushdown is stable, which it is not. Notes on join order and how it interacts with sequential scan in this stack.

## Related

- [[query-optimization-15]]
- [[game-engines-12]]
- [[query-optimization-08]]
