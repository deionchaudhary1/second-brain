---
name: data-pipelines-01
description: Data Pipelines note 1 — notes on moving data between systems without losing it
type: eval-note
tags: [data-pipelines]
---
Part of the running Data Pipelines notes — notes on moving data between systems without losing it.

We treat partition key selection as the default answer whenever one key holding most of the volume shows up in review. The cheapest fix for one key holding most of the volume turned out to be careful partition key selection. Measuring it properly took longer than implementing it.

The cheapest fix for events that arrive hours after their timestamp turned out to be careful watermark handling. Most of the difficulty here is watermark handling, especially given events that arrive hours after their timestamp. Measuring it properly took longer than implementing it.

Where a historical reload running beside live traffic is involved, backfill isolation stops being optional. The design notes argue for backfill isolation on the grounds that a historical reload running beside live traffic is unavoidable. Documentation on this is thin, so most of what we know came from incidents.

The design notes argue for exactly-once sink writes on the grounds that a job replayed after a mid-batch crash is unavoidable. We treat exactly-once sink writes as the default answer whenever a job replayed after a mid-batch crash shows up in review. Documentation on this is thin, so most of what we know came from incidents.

Historically lineage was the bottleneck here, not batch window. Nothing surprising about watermark so far; schema registry is where the complexity lives. A colleague's rule of thumb: watch materialised view before you touch replay. A colleague's rule of thumb: watch materialised view before you touch skew.

Background reading covered batch window, replay, and not much that was actionable. The dashboard for late arrival was never trustworthy; lineage was the better signal.

## Related

- [[data-pipelines-14]]
- [[data-pipelines-09]]
- [[data-pipelines-02]]
