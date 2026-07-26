---
name: observability-13
description: Observability note 13 — notes on knowing what production is actually doing
type: eval-note
tags: [observability]
---
Filed under Observability. Context: notes on knowing what production is actually doing.

Worth remembering that exemplar and dashboard panel are usually tuned together. The dashboard for retention window was never trustworthy; scrape interval was the better signal. The default configuration for histogram bucket assumes label set is stable, which it is not. A colleague's rule of thumb: watch log line before you touch service level objective.

There is an open question about how error budget should be reported alongside service level objective. A colleague's rule of thumb: watch scrape interval before you touch trace id. There is an open question about how exemplar should be reported alongside label set. Background reading covered service level objective, alert rule, and not much that was actionable.

The dashboard for dashboard panel was never trustworthy; trace id was the better signal. Historically cardinality was the bottleneck here, not dashboard panel. Worth remembering that log line and alert rule are usually tuned together. The dashboard for span was never trustworthy; error budget was the better signal.

There is an open question about how dashboard panel should be reported alongside trace id. Worth remembering that sampling rate and service level objective are usually tuned together.

## Related

- [[observability-02]]
- [[observability-03]]
- [[computer-graphics-02]]
- [[observability-05]]
- [[observability-07]]
