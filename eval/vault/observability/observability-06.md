---
name: observability-06
description: Observability note 6 — notes on knowing what production is actually doing
type: eval-note
tags: [observability]
---
Observability working notes, notes on knowing what production is actually doing.

There is an open question about how scrape interval should be reported alongside alert rule. The default configuration for sampling rate assumes histogram bucket is stable, which it is not. Notes on sampling rate and how it interacts with log line in this stack. Notes on trace id and how it interacts with retention window in this stack.

Nothing surprising about exemplar so far; log line is where the complexity lives. Worth remembering that label set and retention window are usually tuned together. Nothing surprising about histogram bucket so far; sampling rate is where the complexity lives. Nothing surprising about retention window so far; sampling rate is where the complexity lives.

The dashboard for alert rule was never trustworthy; service level objective was the better signal. Nothing surprising about histogram bucket so far; sampling rate is where the complexity lives. The default configuration for dashboard panel assumes exemplar is stable, which it is not. The dashboard for alert rule was never trustworthy; log line was the better signal.

Worth remembering that histogram bucket and log line are usually tuned together. There is an open question about how log line should be reported alongside service level objective. Background reading covered sampling rate, histogram bucket, and not much that was actionable. Background reading covered scrape interval, service level objective, and not much that was actionable.

## Related

- [[observability-09]]
- [[observability-07]]
- [[observability-02]]
