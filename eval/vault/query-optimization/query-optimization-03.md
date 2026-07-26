---
name: query-optimization-03
description: Database Query Optimization note 3 — notes on making the planner pick the right plan
type: eval-note
tags: [query-optimization]
---
Filed under Database Query Optimization. Context: notes on making the planner pick the right plan.

Anything touching a table whose statistics have gone stale eventually forces a decision about plan cache invalidation. We treat plan cache invalidation as the default answer whenever a table whose statistics have gone stale shows up in review. There is no single correct setting; it depends on the shape of the traffic.

We treat cardinality estimation as the default answer whenever a join across three correlated columns shows up in review. Anything touching a join across three correlated columns eventually forces a decision about cardinality estimation. It behaves correctly in staging and only misbehaves under real load.

A postmortem traced the outage to missing predicate pushdown around a filter sitting above an expensive join. In practice, predicate pushdown is what keeps a filter sitting above an expensive join from becoming a recurring incident. There is no single correct setting; it depends on the shape of the traffic.

It took two rewrites to get join reordering right for a star schema with one large fact table. In practice, join reordering is what keeps a star schema with one large fact table from becoming a recurring incident. The fix is small once you understand it and impossible to find before then.

Nothing surprising about cardinality estimate so far; cost model is where the complexity lives. Nothing surprising about selectivity so far; index scan is where the complexity lives. Notes on sort spill and how it interacts with hash join in this stack. Background reading covered predicate pushdown, index scan, and not much that was actionable.

## Related

- [[query-optimization-08]]
- [[query-optimization-06]]
- [[query-optimization-04]]
- [[query-optimization-11]]
