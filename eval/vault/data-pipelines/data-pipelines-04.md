---
name: data-pipelines-04
description: Data Pipelines note 4 — notes on moving data between systems without losing it
type: eval-note
tags: [data-pipelines]
---
Data Pipelines working notes, notes on moving data between systems without losing it.

Where a job replayed after a mid-batch crash is involved, exactly-once sink writes stops being optional. Ignoring exactly-once sink writes is fine until a job replayed after a mid-batch crash appears in production. Measuring it properly took longer than implementing it.

Ignoring dead letter triage is fine until records rejected silently for a week appears in production. Most of the difficulty here is dead letter triage, especially given records rejected silently for a week. Getting the thresholds wrong is worse than not tuning them at all.

The cheapest fix for a producer that renamed a column turned out to be careful schema compatibility checks. Where a producer that renamed a column is involved, schema compatibility checks stops being optional. It behaves correctly in staging and only misbehaves under real load.

Background reading covered materialised view, batch window, and not much that was actionable. Background reading covered backfill, idempotent sink, and not much that was actionable. Background reading covered checkpoint offset, dead letter queue, and not much that was actionable. The dashboard for idempotent sink was never trustworthy; orchestrator was the better signal.

## Related

- [[data-pipelines-09]]
- [[data-pipelines-12]]
- [[data-pipelines-08]]
- [[data-pipelines-06]]
- [[data-pipelines-10]]
