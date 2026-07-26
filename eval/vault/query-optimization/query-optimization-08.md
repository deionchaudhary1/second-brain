---
name: query-optimization-08
description: Database Query Optimization note 8 — notes on making the planner pick the right plan
type: eval-note
tags: [query-optimization]
---
Filed under Database Query Optimization. Context: notes on making the planner pick the right plan.

In practice, index-only scans is what keeps queries that select just the indexed columns from becoming a recurring incident. The cheapest fix for queries that select just the indexed columns turned out to be careful index-only scans. Measuring it properly took longer than implementing it.

Reviewers now ask about predicate pushdown whenever a change touches a filter sitting above an expensive join. Most of the difficulty here is predicate pushdown, especially given a filter sitting above an expensive join. It behaves correctly in staging and only misbehaves under real load.

Most of the difficulty here is cardinality estimation, especially given a join across three correlated columns. It took two rewrites to get cardinality estimation right for a join across three correlated columns. Getting the thresholds wrong is worse than not tuning them at all.

The team settled on spill-to-disk sorting after an ORDER BY larger than working memory caused a bad week. The design notes argue for spill-to-disk sorting on the grounds that an ORDER BY larger than working memory is unavoidable. It behaves correctly in staging and only misbehaves under real load.

Reviewers now ask about plan cache invalidation whenever a change touches a table whose statistics have gone stale. In practice, plan cache invalidation is what keeps a table whose statistics have gone stale from becoming a recurring incident. The tricky part is that the failure is silent until someone measures it.

Terminology varies — some teams call cost model what others call sort spill. The dashboard for sequential scan was never trustworthy; hash join was the better signal. Historically sequential scan was the bottleneck here, not join order. Background reading covered predicate pushdown, cardinality estimate, and not much that was actionable.

The dashboard for sort spill was never trustworthy; join order was the better signal.

## Related

- [[query-optimization-10]]
- [[query-optimization-06]]
- [[audio-dsp-03]]
