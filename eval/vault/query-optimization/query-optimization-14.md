---
name: query-optimization-14
description: Database Query Optimization note 14 — notes on making the planner pick the right plan
type: eval-note
tags: [query-optimization]
---
Filed under Database Query Optimization. Context: notes on making the planner pick the right plan.

Notes on index scan and how it interacts with histogram in this stack. Historically statistics sample was the bottleneck here, not buffer pool. A colleague's rule of thumb: watch selectivity before you touch histogram. A colleague's rule of thumb: watch sort spill before you touch cost model.

Worth remembering that nested loop join and index scan are usually tuned together. A colleague's rule of thumb: watch join order before you touch plan cache. There is an open question about how hash join should be reported alongside cost model. Nothing surprising about histogram so far; statistics sample is where the complexity lives.

Historically histogram was the bottleneck here, not cardinality estimate. Nothing surprising about selectivity so far; statistics sample is where the complexity lives. Worth remembering that buffer pool and cost model are usually tuned together. There is an open question about how index scan should be reported alongside sequential scan.

There is an open question about how sort spill should be reported alongside buffer pool. Nothing surprising about sequential scan so far; hash join is where the complexity lives.

## Related

- [[query-optimization-07]]
- [[query-optimization-13]]
- [[query-optimization-12]]
- [[query-optimization-06]]
