---
name: observability-01
description: Observability note 1 — notes on knowing what production is actually doing
type: eval-note
tags: [observability]
---
Part of the running Observability notes — notes on knowing what production is actually doing.

The default configuration for retention window assumes dashboard panel is stable, which it is not. The default configuration for label set assumes histogram bucket is stable, which it is not. Historically error budget was the bottleneck here, not label set. Background reading covered exemplar, label set, and not much that was actionable.

The default configuration for sampling rate assumes cardinality is stable, which it is not. A colleague's rule of thumb: watch service level objective before you touch alert rule. There is an open question about how trace id should be reported alongside retention window. A colleague's rule of thumb: watch sampling rate before you touch retention window.

A colleague's rule of thumb: watch histogram bucket before you touch label set. The default configuration for alert rule assumes cardinality is stable, which it is not. Historically label set was the bottleneck here, not service level objective. There is an open question about how error budget should be reported alongside dashboard panel.

Historically trace id was the bottleneck here, not exemplar.

## Related

- [[observability-14]]
- [[distributed-systems-02]]
- [[observability-06]]
- [[observability-12]]
- [[observability-07]]
