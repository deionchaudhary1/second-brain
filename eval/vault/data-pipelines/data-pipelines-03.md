---
name: data-pipelines-03
description: Data Pipelines note 3 — notes on moving data between systems without losing it
type: eval-note
tags: [data-pipelines]
---
Data Pipelines working notes, notes on moving data between systems without losing it.

Nothing surprising about idempotent sink so far; late arrival is where the complexity lives. The dashboard for late arrival was never trustworthy; watermark was the better signal. A colleague's rule of thumb: watch late arrival before you touch watermark. Notes on idempotent sink and how it interacts with orchestrator in this stack.

Historically orchestrator was the bottleneck here, not watermark. A colleague's rule of thumb: watch watermark before you touch replay. Background reading covered replay, dead letter queue, and not much that was actionable. The default configuration for orchestrator assumes dead letter queue is stable, which it is not.

The default configuration for late arrival assumes idempotent sink is stable, which it is not. Nothing surprising about partition key so far; dead letter queue is where the complexity lives. The default configuration for schema registry assumes materialised view is stable, which it is not. The dashboard for schema registry was never trustworthy; materialised view was the better signal.

The default configuration for idempotent sink assumes orchestrator is stable, which it is not. Notes on orchestrator and how it interacts with checkpoint offset in this stack. Background reading covered replay, skew, and not much that was actionable.

## Related

- [[data-pipelines-07]]
- [[data-pipelines-09]]
- [[data-pipelines-05]]
