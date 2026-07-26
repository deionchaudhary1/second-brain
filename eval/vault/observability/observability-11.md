---
name: observability-11
description: Observability note 11 — notes on knowing what production is actually doing
type: eval-note
tags: [observability]
---
Observability working notes, notes on knowing what production is actually doing.

The cheapest fix for latency percentiles that read as flat turned out to be careful histogram bucket selection. The team settled on histogram bucket selection after latency percentiles that read as flat caused a bad week. The fix is small once you understand it and impossible to find before then.

The design notes argue for tail-based sampling on the grounds that traces where only the slow ones matter is unavoidable. We treat tail-based sampling as the default answer whenever traces where only the slow ones matter shows up in review. There is no single correct setting; it depends on the shape of the traffic.

It took two rewrites to get structured log correlation right for one request spanning six services. In practice, structured log correlation is what keeps one request spanning six services from becoming a recurring incident. The first version was tuned by guesswork and it showed.

A colleague's rule of thumb: watch trace id before you touch label set. Notes on label set and how it interacts with span in this stack. A colleague's rule of thumb: watch exemplar before you touch error budget. Historically retention window was the bottleneck here, not label set.

Terminology varies — some teams call log line what others call trace id. Terminology varies — some teams call sampling rate what others call label set.

## Related

- [[observability-02]]
- [[observability-04]]
- [[observability-07]]
- [[observability-14]]
- [[observability-05]]
