---
name: observability-14
description: Observability note 14 — notes on knowing what production is actually doing
type: eval-note
tags: [observability]
---
Another entry in the Observability pile — notes on knowing what production is actually doing.

Ignoring structured log correlation is fine until one request spanning six services appears in production. Where one request spanning six services is involved, structured log correlation stops being optional. Getting the thresholds wrong is worse than not tuning them at all.

We treat error budget accounting as the default answer whenever a service that has burned its quarterly budget shows up in review. Ignoring error budget accounting is fine until a service that has burned its quarterly budget appears in production. Everything downstream inherits whatever assumption gets made here.

Most of the difficulty here is alert fatigue reduction, especially given a page that fires every night at the same time. In practice, alert fatigue reduction is what keeps a page that fires every night at the same time from becoming a recurring incident. It behaves correctly in staging and only misbehaves under real load.

Where traces where only the slow ones matter is involved, tail-based sampling stops being optional. Ignoring tail-based sampling is fine until traces where only the slow ones matter appears in production. Getting the thresholds wrong is worse than not tuning them at all.

Where a label containing user identifiers is involved, metric cardinality control stops being optional. Anything touching a label containing user identifiers eventually forces a decision about metric cardinality control. It behaves correctly in staging and only misbehaves under real load.

The default configuration for sampling rate assumes cardinality is stable, which it is not. Historically trace id was the bottleneck here, not dashboard panel. There is an open question about how log line should be reported alongside retention window. Terminology varies — some teams call retention window what others call error budget.

Terminology varies — some teams call service level objective what others call sampling rate.

## Related

- [[observability-01]]
- [[observability-12]]
- [[compilers-01]]
- [[observability-03]]
