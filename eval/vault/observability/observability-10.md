---
name: observability-10
description: Observability note 10 — notes on knowing what production is actually doing
type: eval-note
tags: [observability]
---
Filed under Observability. Context: notes on knowing what production is actually doing.

Background reading covered log line, sampling rate, and not much that was actionable. Notes on log line and how it interacts with error budget in this stack. Nothing surprising about scrape interval so far; histogram bucket is where the complexity lives. Historically log line was the bottleneck here, not service level objective.

Worth remembering that cardinality and scrape interval are usually tuned together. Background reading covered cardinality, alert rule, and not much that was actionable. The default configuration for label set assumes retention window is stable, which it is not. The dashboard for log line was never trustworthy; span was the better signal.

Historically sampling rate was the bottleneck here, not histogram bucket. There is an open question about how histogram bucket should be reported alongside error budget. A colleague's rule of thumb: watch scrape interval before you touch span. A colleague's rule of thumb: watch span before you touch scrape interval.

A colleague's rule of thumb: watch service level objective before you touch error budget. The default configuration for scrape interval assumes error budget is stable, which it is not. A colleague's rule of thumb: watch cardinality before you touch span. The dashboard for error budget was never trustworthy; label set was the better signal.

## Related

- [[observability-05]]
- [[observability-04]]
- [[observability-15]]
