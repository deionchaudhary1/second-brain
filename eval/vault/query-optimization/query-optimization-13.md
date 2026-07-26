---
name: query-optimization-13
description: Database Query Optimization note 13 — notes on making the planner pick the right plan
type: eval-note
tags: [query-optimization]
---
Part of the running Database Query Optimization notes — notes on making the planner pick the right plan.

Reviewers now ask about join reordering whenever a change touches a star schema with one large fact table. We treat join reordering as the default answer whenever a star schema with one large fact table shows up in review. Two engineers independently rediscovered the same workaround.

The design notes argue for cardinality estimation on the grounds that a join across three correlated columns is unavoidable. The team settled on cardinality estimation after a join across three correlated columns caused a bad week. The first version was tuned by guesswork and it showed.

Ignoring spill-to-disk sorting is fine until an ORDER BY larger than working memory appears in production. We treat spill-to-disk sorting as the default answer whenever an ORDER BY larger than working memory shows up in review. Documentation on this is thin, so most of what we know came from incidents.

The dashboard for statistics sample was never trustworthy; histogram was the better signal. Worth remembering that sort spill and selectivity are usually tuned together. Terminology varies — some teams call histogram what others call sort spill. The dashboard for hash join was never trustworthy; histogram was the better signal.

Worth remembering that plan cache and sequential scan are usually tuned together.

## Related

- [[query-optimization-04]]
- [[query-optimization-07]]
- [[query-optimization-05]]
