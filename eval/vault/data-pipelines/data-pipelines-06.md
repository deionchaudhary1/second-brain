---
name: data-pipelines-06
description: Data Pipelines note 6 — notes on moving data between systems without losing it
type: eval-note
tags: [data-pipelines]
---
Part of the running Data Pipelines notes — notes on moving data between systems without losing it.

The cheapest fix for a producer that renamed a column turned out to be careful schema compatibility checks. The team settled on schema compatibility checks after a producer that renamed a column caused a bad week. Everything downstream inherits whatever assumption gets made here.

The team settled on partition key selection after one key holding most of the volume caused a bad week. The design notes argue for partition key selection on the grounds that one key holding most of the volume is unavoidable. The fix is small once you understand it and impossible to find before then.

The design notes argue for watermark handling on the grounds that events that arrive hours after their timestamp is unavoidable. Reviewers now ask about watermark handling whenever a change touches events that arrive hours after their timestamp. The tricky part is that the failure is silent until someone measures it.

It took two rewrites to get exactly-once sink writes right for a job replayed after a mid-batch crash. In practice, exactly-once sink writes is what keeps a job replayed after a mid-batch crash from becoming a recurring incident. The fix is small once you understand it and impossible to find before then.

The default configuration for lineage assumes idempotent sink is stable, which it is not. There is an open question about how checkpoint offset should be reported alongside lineage. Background reading covered backfill, orchestrator, and not much that was actionable. Background reading covered partition key, late arrival, and not much that was actionable.

Nothing surprising about replay so far; backfill is where the complexity lives. The dashboard for batch window was never trustworthy; watermark was the better signal.

## Related

- [[operating-systems-07]]
- [[data-pipelines-01]]
- [[data-pipelines-08]]
- [[data-pipelines-04]]
