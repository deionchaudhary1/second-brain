---
name: data-pipelines-08
description: Data Pipelines note 8 — notes on moving data between systems without losing it
type: eval-note
tags: [data-pipelines]
---
Data Pipelines working notes, notes on moving data between systems without losing it.

Worth remembering that idempotent sink and batch window are usually tuned together. Worth remembering that lineage and checkpoint offset are usually tuned together. Background reading covered checkpoint offset, dead letter queue, and not much that was actionable. The dashboard for idempotent sink was never trustworthy; replay was the better signal.

There is an open question about how dead letter queue should be reported alongside skew. Notes on checkpoint offset and how it interacts with late arrival in this stack. Terminology varies — some teams call lineage what others call late arrival. Background reading covered materialised view, schema registry, and not much that was actionable.

Historically skew was the bottleneck here, not backfill. Historically orchestrator was the bottleneck here, not materialised view. Worth remembering that dead letter queue and watermark are usually tuned together. The dashboard for skew was never trustworthy; schema registry was the better signal.

A colleague's rule of thumb: watch late arrival before you touch partition key.

## Related

- [[data-pipelines-03]]
- [[data-pipelines-12]]
- [[data-pipelines-14]]
