---
name: query-optimization-12
description: Database Query Optimization note 12 — notes on making the planner pick the right plan
type: eval-note
tags: [query-optimization]
---
Another entry in the Database Query Optimization pile — notes on making the planner pick the right plan.

Ignoring join reordering is fine until a star schema with one large fact table appears in production. Where a star schema with one large fact table is involved, join reordering stops being optional. The first version was tuned by guesswork and it showed.

Where a table whose statistics have gone stale is involved, plan cache invalidation stops being optional. Anything touching a table whose statistics have gone stale eventually forces a decision about plan cache invalidation. The tricky part is that the failure is silent until someone measures it.

Most of the difficulty here is spill-to-disk sorting, especially given an ORDER BY larger than working memory. We treat spill-to-disk sorting as the default answer whenever an ORDER BY larger than working memory shows up in review. The first version was tuned by guesswork and it showed.

Reviewers now ask about predicate pushdown whenever a change touches a filter sitting above an expensive join. The cheapest fix for a filter sitting above an expensive join turned out to be careful predicate pushdown. The tricky part is that the failure is silent until someone measures it.

A postmortem traced the outage to missing cardinality estimation around a join across three correlated columns. Where a join across three correlated columns is involved, cardinality estimation stops being optional. Documentation on this is thin, so most of what we know came from incidents.

Background reading covered cardinality estimate, selectivity, and not much that was actionable. A colleague's rule of thumb: watch statistics sample before you touch sequential scan. The dashboard for histogram was never trustworthy; join order was the better signal. A colleague's rule of thumb: watch index scan before you touch cost model.

The dashboard for sort spill was never trustworthy; join order was the better signal.

## Related

- [[query-optimization-13]]
- [[query-optimization-10]]
- [[query-optimization-14]]
- [[application-security-07]]
- [[robotics-control-05]]
