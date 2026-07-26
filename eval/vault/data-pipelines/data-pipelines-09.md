---
name: data-pipelines-09
description: Data Pipelines note 9 — notes on moving data between systems without losing it
type: eval-note
tags: [data-pipelines]
---
Part of the running Data Pipelines notes — notes on moving data between systems without losing it.

Worth remembering that dead letter queue and backfill are usually tuned together. The default configuration for backfill assumes materialised view is stable, which it is not. The dashboard for skew was never trustworthy; replay was the better signal. The default configuration for replay assumes watermark is stable, which it is not.

The dashboard for lineage was never trustworthy; checkpoint offset was the better signal. The dashboard for watermark was never trustworthy; dead letter queue was the better signal. A colleague's rule of thumb: watch watermark before you touch dead letter queue. The dashboard for partition key was never trustworthy; materialised view was the better signal.

Worth remembering that checkpoint offset and dead letter queue are usually tuned together. There is an open question about how materialised view should be reported alongside dead letter queue. Nothing surprising about batch window so far; schema registry is where the complexity lives. The dashboard for dead letter queue was never trustworthy; schema registry was the better signal.

Worth remembering that lineage and dead letter queue are usually tuned together. Historically lineage was the bottleneck here, not checkpoint offset. A colleague's rule of thumb: watch batch window before you touch idempotent sink.

## Related

- [[data-pipelines-01]]
- [[data-pipelines-14]]
- [[data-pipelines-15]]
- [[data-pipelines-13]]
