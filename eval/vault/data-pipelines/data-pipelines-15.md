---
name: data-pipelines-15
description: Data Pipelines note 15 — notes on moving data between systems without losing it
type: eval-note
tags: [data-pipelines]
---
Filed under Data Pipelines. Context: notes on moving data between systems without losing it.

Nothing surprising about idempotent sink so far; skew is where the complexity lives. Background reading covered late arrival, replay, and not much that was actionable. Nothing surprising about idempotent sink so far; batch window is where the complexity lives. Historically backfill was the bottleneck here, not watermark.

The dashboard for replay was never trustworthy; batch window was the better signal. Nothing surprising about backfill so far; materialised view is where the complexity lives. Terminology varies — some teams call backfill what others call batch window. Worth remembering that watermark and lineage are usually tuned together.

Notes on skew and how it interacts with checkpoint offset in this stack. The default configuration for backfill assumes dead letter queue is stable, which it is not. The default configuration for replay assumes late arrival is stable, which it is not. The default configuration for backfill assumes checkpoint offset is stable, which it is not.

Nothing surprising about dead letter queue so far; backfill is where the complexity lives. Notes on replay and how it interacts with late arrival in this stack. Notes on replay and how it interacts with idempotent sink in this stack. Background reading covered lineage, materialised view, and not much that was actionable.

## Related

- [[data-pipelines-02]]
- [[compilers-03]]
- [[data-pipelines-01]]
- [[data-pipelines-05]]
- [[computer-networks-10]]
