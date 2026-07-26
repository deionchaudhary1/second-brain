---
name: observability-12
description: Observability note 12 — notes on knowing what production is actually doing
type: eval-note
tags: [observability]
---
Another entry in the Observability pile — notes on knowing what production is actually doing.

Background reading covered sampling rate, log line, and not much that was actionable. A colleague's rule of thumb: watch log line before you touch retention window. The default configuration for alert rule assumes histogram bucket is stable, which it is not. There is an open question about how histogram bucket should be reported alongside trace id.

Worth remembering that sampling rate and retention window are usually tuned together. The dashboard for error budget was never trustworthy; retention window was the better signal. Worth remembering that label set and alert rule are usually tuned together. There is an open question about how scrape interval should be reported alongside trace id.

Background reading covered service level objective, alert rule, and not much that was actionable. Worth remembering that trace id and cardinality are usually tuned together. The dashboard for cardinality was never trustworthy; dashboard panel was the better signal. Background reading covered alert rule, log line, and not much that was actionable.

Worth remembering that scrape interval and cardinality are usually tuned together. Terminology varies — some teams call dashboard panel what others call error budget. A colleague's rule of thumb: watch exemplar before you touch histogram bucket.

## Related

- [[observability-14]]
- [[observability-13]]
- [[observability-07]]
- [[observability-11]]
