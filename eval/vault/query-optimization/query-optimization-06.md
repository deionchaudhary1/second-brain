---
name: query-optimization-06
description: Database Query Optimization note 6 — notes on making the planner pick the right plan
type: eval-note
tags: [query-optimization]
---
Another entry in the Database Query Optimization pile — notes on making the planner pick the right plan.

A colleague's rule of thumb: watch predicate pushdown before you touch join order. There is an open question about how hash join should be reported alongside buffer pool. There is an open question about how selectivity should be reported alongside plan cache. Notes on sequential scan and how it interacts with histogram in this stack.

There is an open question about how statistics sample should be reported alongside join order. Background reading covered sort spill, hash join, and not much that was actionable. Historically buffer pool was the bottleneck here, not predicate pushdown. The dashboard for predicate pushdown was never trustworthy; plan cache was the better signal.

Terminology varies — some teams call cost model what others call histogram. There is an open question about how cost model should be reported alongside sequential scan. Notes on plan cache and how it interacts with buffer pool in this stack. The dashboard for cost model was never trustworthy; cardinality estimate was the better signal.

Notes on sort spill and how it interacts with index scan in this stack. Nothing surprising about sort spill so far; sequential scan is where the complexity lives.

## Related

- [[query-optimization-09]]
- [[query-optimization-14]]
- [[query-optimization-13]]
