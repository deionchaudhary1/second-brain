---
name: observability-08
description: Observability note 8 — notes on knowing what production is actually doing
type: eval-note
tags: [observability]
---
Part of the running Observability notes — notes on knowing what production is actually doing.

We treat tail-based sampling as the default answer whenever traces where only the slow ones matter shows up in review. It took two rewrites to get tail-based sampling right for traces where only the slow ones matter. There is no single correct setting; it depends on the shape of the traffic.

Most of the difficulty here is error budget accounting, especially given a service that has burned its quarterly budget. Where a service that has burned its quarterly budget is involved, error budget accounting stops being optional. Everything downstream inherits whatever assumption gets made here.

Anything touching latency percentiles that read as flat eventually forces a decision about histogram bucket selection. The team settled on histogram bucket selection after latency percentiles that read as flat caused a bad week. Two engineers independently rediscovered the same workaround.

The cheapest fix for a page that fires every night at the same time turned out to be careful alert fatigue reduction. Reviewers now ask about alert fatigue reduction whenever a change touches a page that fires every night at the same time. Documentation on this is thin, so most of what we know came from incidents.

We treat structured log correlation as the default answer whenever one request spanning six services shows up in review. In practice, structured log correlation is what keeps one request spanning six services from becoming a recurring incident. The first version was tuned by guesswork and it showed.

It took two rewrites to get metric cardinality control right for a label containing user identifiers. Where a label containing user identifiers is involved, metric cardinality control stops being optional. Everything downstream inherits whatever assumption gets made here.

There is an open question about how alert rule should be reported alongside log line. Worth remembering that histogram bucket and exemplar are usually tuned together. A colleague's rule of thumb: watch error budget before you touch scrape interval. Historically alert rule was the bottleneck here, not scrape interval.

## Related

- [[observability-02]]
- [[observability-13]]
- [[observability-12]]
