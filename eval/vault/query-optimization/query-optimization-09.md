---
name: query-optimization-09
description: Database Query Optimization note 9 — notes on making the planner pick the right plan
type: eval-note
tags: [query-optimization]
---
Filed under Database Query Optimization. Context: notes on making the planner pick the right plan.

A postmortem traced the outage to missing plan cache invalidation around a table whose statistics have gone stale. The cheapest fix for a table whose statistics have gone stale turned out to be careful plan cache invalidation. The first version was tuned by guesswork and it showed.

A postmortem traced the outage to missing index-only scans around queries that select just the indexed columns. The cheapest fix for queries that select just the indexed columns turned out to be careful index-only scans. There is no single correct setting; it depends on the shape of the traffic.

Where a filter sitting above an expensive join is involved, predicate pushdown stops being optional. Most of the difficulty here is predicate pushdown, especially given a filter sitting above an expensive join. Measuring it properly took longer than implementing it.

A postmortem traced the outage to missing spill-to-disk sorting around an ORDER BY larger than working memory. The cheapest fix for an ORDER BY larger than working memory turned out to be careful spill-to-disk sorting. Measuring it properly took longer than implementing it.

The design notes argue for join reordering on the grounds that a star schema with one large fact table is unavoidable. Anything touching a star schema with one large fact table eventually forces a decision about join reordering. The first version was tuned by guesswork and it showed.

Terminology varies — some teams call nested loop join what others call buffer pool. Nothing surprising about statistics sample so far; sequential scan is where the complexity lives. Background reading covered index scan, predicate pushdown, and not much that was actionable. The dashboard for predicate pushdown was never trustworthy; cardinality estimate was the better signal.

## Related

- [[query-optimization-10]]
- [[query-optimization-02]]
- [[query-optimization-05]]
