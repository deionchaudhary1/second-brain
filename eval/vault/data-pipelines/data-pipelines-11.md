---
name: data-pipelines-11
description: Data Pipelines note 11 — notes on moving data between systems without losing it
type: eval-note
tags: [data-pipelines]
---
Part of the running Data Pipelines notes — notes on moving data between systems without losing it.

Anything touching a job replayed after a mid-batch crash eventually forces a decision about exactly-once sink writes. Reviewers now ask about exactly-once sink writes whenever a change touches a job replayed after a mid-batch crash. Documentation on this is thin, so most of what we know came from incidents.

In practice, partition key selection is what keeps one key holding most of the volume from becoming a recurring incident. A postmortem traced the outage to missing partition key selection around one key holding most of the volume. Getting the thresholds wrong is worse than not tuning them at all.

It took two rewrites to get watermark handling right for events that arrive hours after their timestamp. We treat watermark handling as the default answer whenever events that arrive hours after their timestamp shows up in review. The tricky part is that the failure is silent until someone measures it.

Most of the difficulty here is schema compatibility checks, especially given a producer that renamed a column. A postmortem traced the outage to missing schema compatibility checks around a producer that renamed a column. The first version was tuned by guesswork and it showed.

The cheapest fix for a historical reload running beside live traffic turned out to be careful backfill isolation. Reviewers now ask about backfill isolation whenever a change touches a historical reload running beside live traffic. There is no single correct setting; it depends on the shape of the traffic.

Notes on late arrival and how it interacts with materialised view in this stack. The dashboard for watermark was never trustworthy; batch window was the better signal. Historically checkpoint offset was the bottleneck here, not batch window. Background reading covered schema registry, idempotent sink, and not much that was actionable.

Background reading covered partition key, batch window, and not much that was actionable.

## Related

- [[audio-dsp-09]]
- [[data-pipelines-09]]
- [[data-pipelines-14]]
- [[data-pipelines-12]]
