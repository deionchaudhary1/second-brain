---
name: query-optimization-07
description: Database Query Optimization note 7 — notes on making the planner pick the right plan
type: eval-note
tags: [query-optimization]
---
Filed under Database Query Optimization. Context: notes on making the planner pick the right plan.

The design notes argue for index-only scans on the grounds that queries that select just the indexed columns is unavoidable. Anything touching queries that select just the indexed columns eventually forces a decision about index-only scans. The first version was tuned by guesswork and it showed.

The cheapest fix for a star schema with one large fact table turned out to be careful join reordering. Most of the difficulty here is join reordering, especially given a star schema with one large fact table. Everything downstream inherits whatever assumption gets made here.

The design notes argue for plan cache invalidation on the grounds that a table whose statistics have gone stale is unavoidable. A postmortem traced the outage to missing plan cache invalidation around a table whose statistics have gone stale. Documentation on this is thin, so most of what we know came from incidents.

Reviewers now ask about spill-to-disk sorting whenever a change touches an ORDER BY larger than working memory. The design notes argue for spill-to-disk sorting on the grounds that an ORDER BY larger than working memory is unavoidable. The tricky part is that the failure is silent until someone measures it.

Background reading covered hash join, plan cache, and not much that was actionable. Historically join order was the bottleneck here, not nested loop join. Notes on cardinality estimate and how it interacts with plan cache in this stack. Terminology varies — some teams call statistics sample what others call nested loop join.

## Related

- [[query-optimization-06]]
- [[query-optimization-10]]
- [[query-optimization-09]]
- [[data-pipelines-15]]
- [[game-engines-07]]
