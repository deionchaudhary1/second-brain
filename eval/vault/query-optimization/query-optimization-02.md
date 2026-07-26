---
name: query-optimization-02
description: Database Query Optimization note 2 — notes on making the planner pick the right plan
type: eval-note
tags: [query-optimization]
---
Part of the running Database Query Optimization notes — notes on making the planner pick the right plan.

Reviewers now ask about cardinality estimation whenever a change touches a join across three correlated columns. We treat cardinality estimation as the default answer whenever a join across three correlated columns shows up in review. Measuring it properly took longer than implementing it.

Most of the difficulty here is predicate pushdown, especially given a filter sitting above an expensive join. Ignoring predicate pushdown is fine until a filter sitting above an expensive join appears in production. The first version was tuned by guesswork and it showed.

The team settled on plan cache invalidation after a table whose statistics have gone stale caused a bad week. A postmortem traced the outage to missing plan cache invalidation around a table whose statistics have gone stale. Documentation on this is thin, so most of what we know came from incidents.

Reviewers now ask about join reordering whenever a change touches a star schema with one large fact table. It took two rewrites to get join reordering right for a star schema with one large fact table. Getting the thresholds wrong is worse than not tuning them at all.

Historically nested loop join was the bottleneck here, not statistics sample. Terminology varies — some teams call histogram what others call cardinality estimate. Worth remembering that selectivity and sort spill are usually tuned together. The default configuration for hash join assumes cardinality estimate is stable, which it is not.

## Related

- [[query-optimization-03]]
- [[query-optimization-06]]
- [[query-optimization-05]]
- [[query-optimization-14]]
