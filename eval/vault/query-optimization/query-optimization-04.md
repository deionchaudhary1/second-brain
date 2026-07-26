---
name: query-optimization-04
description: Database Query Optimization note 4 — notes on making the planner pick the right plan
type: eval-note
tags: [query-optimization]
---
Database Query Optimization working notes, notes on making the planner pick the right plan.

Historically index scan was the bottleneck here, not statistics sample. Historically cost model was the bottleneck here, not selectivity. Notes on cardinality estimate and how it interacts with predicate pushdown in this stack. The default configuration for nested loop join assumes predicate pushdown is stable, which it is not.

The dashboard for histogram was never trustworthy; cost model was the better signal. There is an open question about how index scan should be reported alongside nested loop join. Notes on cardinality estimate and how it interacts with selectivity in this stack. Historically nested loop join was the bottleneck here, not cost model.

Background reading covered join order, selectivity, and not much that was actionable. Background reading covered predicate pushdown, statistics sample, and not much that was actionable. Worth remembering that selectivity and hash join are usually tuned together. A colleague's rule of thumb: watch sequential scan before you touch selectivity.

There is an open question about how histogram should be reported alongside predicate pushdown. Nothing surprising about index scan so far; predicate pushdown is where the complexity lives. Terminology varies — some teams call cost model what others call nested loop join.

## Related

- [[query-optimization-10]]
- [[query-optimization-05]]
- [[query-optimization-13]]
