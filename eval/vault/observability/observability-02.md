---
name: observability-02
description: Observability note 2 — notes on knowing what production is actually doing
type: eval-note
tags: [observability]
---
Another entry in the Observability pile — notes on knowing what production is actually doing.

Where traces where only the slow ones matter is involved, tail-based sampling stops being optional. The team settled on tail-based sampling after traces where only the slow ones matter caused a bad week. Measuring it properly took longer than implementing it.

Reviewers now ask about error budget accounting whenever a change touches a service that has burned its quarterly budget. In practice, error budget accounting is what keeps a service that has burned its quarterly budget from becoming a recurring incident. Getting the thresholds wrong is worse than not tuning them at all.

The cheapest fix for a label containing user identifiers turned out to be careful metric cardinality control. Reviewers now ask about metric cardinality control whenever a change touches a label containing user identifiers. The tricky part is that the failure is silent until someone measures it.

Reviewers now ask about histogram bucket selection whenever a change touches latency percentiles that read as flat. We treat histogram bucket selection as the default answer whenever latency percentiles that read as flat shows up in review. Everything downstream inherits whatever assumption gets made here.

The team settled on structured log correlation after one request spanning six services caused a bad week. We treat structured log correlation as the default answer whenever one request spanning six services shows up in review. The fix is small once you understand it and impossible to find before then.

Reviewers now ask about alert fatigue reduction whenever a change touches a page that fires every night at the same time. Where a page that fires every night at the same time is involved, alert fatigue reduction stops being optional. It behaves correctly in staging and only misbehaves under real load.

Notes on error budget and how it interacts with exemplar in this stack. Terminology varies — some teams call log line what others call service level objective. The dashboard for span was never trustworthy; sampling rate was the better signal. A colleague's rule of thumb: watch trace id before you touch label set.

The dashboard for alert rule was never trustworthy; histogram bucket was the better signal. Terminology varies — some teams call log line what others call retention window.

## Related

- [[observability-04]]
- [[observability-01]]
- [[observability-12]]
- [[observability-11]]
