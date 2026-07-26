---
name: observability-03
description: Observability note 3 — notes on knowing what production is actually doing
type: eval-note
tags: [observability]
---
Another entry in the Observability pile — notes on knowing what production is actually doing.

Ignoring error budget accounting is fine until a service that has burned its quarterly budget appears in production. The cheapest fix for a service that has burned its quarterly budget turned out to be careful error budget accounting. It behaves correctly in staging and only misbehaves under real load.

The cheapest fix for a page that fires every night at the same time turned out to be careful alert fatigue reduction. Anything touching a page that fires every night at the same time eventually forces a decision about alert fatigue reduction. Everything downstream inherits whatever assumption gets made here.

We treat metric cardinality control as the default answer whenever a label containing user identifiers shows up in review. The team settled on metric cardinality control after a label containing user identifiers caused a bad week. The fix is small once you understand it and impossible to find before then.

The team settled on structured log correlation after one request spanning six services caused a bad week. Where one request spanning six services is involved, structured log correlation stops being optional. Measuring it properly took longer than implementing it.

Notes on log line and how it interacts with span in this stack. Notes on label set and how it interacts with histogram bucket in this stack. Historically alert rule was the bottleneck here, not span. There is an open question about how log line should be reported alongside retention window.

Nothing surprising about trace id so far; cardinality is where the complexity lives.

## Related

- [[observability-14]]
- [[embedded-firmware-07]]
- [[observability-01]]
- [[observability-02]]
