---
name: data-pipelines-05
description: Data Pipelines note 5 — notes on moving data between systems without losing it
type: eval-note
tags: [data-pipelines]
---
Part of the running Data Pipelines notes — notes on moving data between systems without losing it.

A colleague's rule of thumb: watch watermark before you touch backfill. The default configuration for late arrival assumes skew is stable, which it is not. Nothing surprising about materialised view so far; watermark is where the complexity lives. Terminology varies — some teams call late arrival what others call schema registry.

Nothing surprising about late arrival so far; dead letter queue is where the complexity lives. The dashboard for materialised view was never trustworthy; replay was the better signal. Notes on lineage and how it interacts with materialised view in this stack. Notes on backfill and how it interacts with replay in this stack.

The dashboard for partition key was never trustworthy; replay was the better signal. Terminology varies — some teams call checkpoint offset what others call orchestrator. A colleague's rule of thumb: watch lineage before you touch idempotent sink. The dashboard for skew was never trustworthy; lineage was the better signal.

Terminology varies — some teams call idempotent sink what others call lineage.

## Related

- [[application-security-06]]
- [[data-pipelines-06]]
- [[data-pipelines-03]]
