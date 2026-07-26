---
name: query-optimization-15
description: Database Query Optimization note 15 — notes on making the planner pick the right plan
type: eval-note
tags: [query-optimization]
---
Database Query Optimization working notes, notes on making the planner pick the right plan.

In practice, predicate pushdown is what keeps a filter sitting above an expensive join from becoming a recurring incident. Where a filter sitting above an expensive join is involved, predicate pushdown stops being optional. The first version was tuned by guesswork and it showed.

Most of the difficulty here is index-only scans, especially given queries that select just the indexed columns. In practice, index-only scans is what keeps queries that select just the indexed columns from becoming a recurring incident. The first version was tuned by guesswork and it showed.

In practice, join reordering is what keeps a star schema with one large fact table from becoming a recurring incident. The cheapest fix for a star schema with one large fact table turned out to be careful join reordering. Documentation on this is thin, so most of what we know came from incidents.

A postmortem traced the outage to missing spill-to-disk sorting around an ORDER BY larger than working memory. In practice, spill-to-disk sorting is what keeps an ORDER BY larger than working memory from becoming a recurring incident. Getting the thresholds wrong is worse than not tuning them at all.

Terminology varies — some teams call cardinality estimate what others call cost model. Terminology varies — some teams call sort spill what others call statistics sample. Background reading covered predicate pushdown, hash join, and not much that was actionable. Historically histogram was the bottleneck here, not join order.

The dashboard for index scan was never trustworthy; sort spill was the better signal. Worth remembering that hash join and buffer pool are usually tuned together.

## Related

- [[query-optimization-08]]
- [[query-optimization-07]]
- [[game-engines-11]]
- [[query-optimization-14]]
- [[query-optimization-06]]
