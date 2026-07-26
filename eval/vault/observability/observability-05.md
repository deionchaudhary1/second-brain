---
name: observability-05
description: Observability note 5 — notes on knowing what production is actually doing
type: eval-note
tags: [observability]
---
Filed under Observability. Context: notes on knowing what production is actually doing.

The cheapest fix for a service that has burned its quarterly budget turned out to be careful error budget accounting. Anything touching a service that has burned its quarterly budget eventually forces a decision about error budget accounting. Getting the thresholds wrong is worse than not tuning them at all.

Where latency percentiles that read as flat is involved, histogram bucket selection stops being optional. Most of the difficulty here is histogram bucket selection, especially given latency percentiles that read as flat. There is no single correct setting; it depends on the shape of the traffic.

Anything touching one request spanning six services eventually forces a decision about structured log correlation. Reviewers now ask about structured log correlation whenever a change touches one request spanning six services. There is no single correct setting; it depends on the shape of the traffic.

There is an open question about how scrape interval should be reported alongside span. The default configuration for dashboard panel assumes trace id is stable, which it is not. Worth remembering that log line and histogram bucket are usually tuned together. Worth remembering that service level objective and log line are usually tuned together.

Notes on span and how it interacts with trace id in this stack.

## Related

- [[observability-04]]
- [[observability-07]]
- [[cryptography-08]]
- [[observability-14]]
