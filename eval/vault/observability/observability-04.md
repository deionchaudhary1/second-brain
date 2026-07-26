---
name: observability-04
description: Observability note 4 — notes on knowing what production is actually doing
type: eval-note
tags: [observability]
---
Observability working notes, notes on knowing what production is actually doing.

In practice, metric cardinality control is what keeps a label containing user identifiers from becoming a recurring incident. Reviewers now ask about metric cardinality control whenever a change touches a label containing user identifiers. Measuring it properly took longer than implementing it.

The cheapest fix for a service that has burned its quarterly budget turned out to be careful error budget accounting. Most of the difficulty here is error budget accounting, especially given a service that has burned its quarterly budget. Everything downstream inherits whatever assumption gets made here.

Reviewers now ask about histogram bucket selection whenever a change touches latency percentiles that read as flat. We treat histogram bucket selection as the default answer whenever latency percentiles that read as flat shows up in review. Documentation on this is thin, so most of what we know came from incidents.

A postmortem traced the outage to missing alert fatigue reduction around a page that fires every night at the same time. We treat alert fatigue reduction as the default answer whenever a page that fires every night at the same time shows up in review. Getting the thresholds wrong is worse than not tuning them at all.

The dashboard for histogram bucket was never trustworthy; label set was the better signal. Nothing surprising about scrape interval so far; trace id is where the complexity lives. The default configuration for alert rule assumes scrape interval is stable, which it is not. Terminology varies — some teams call trace id what others call service level objective.

Terminology varies — some teams call span what others call scrape interval.

## Related

- [[observability-12]]
- [[observability-13]]
- [[container-orchestration-09]]
