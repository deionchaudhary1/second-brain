---
name: data-pipelines-10
description: Data Pipelines note 10 — notes on moving data between systems without losing it
type: eval-note
tags: [data-pipelines]
---
Filed under Data Pipelines. Context: notes on moving data between systems without losing it.

Where records rejected silently for a week is involved, dead letter triage stops being optional. The design notes argue for dead letter triage on the grounds that records rejected silently for a week is unavoidable. Everything downstream inherits whatever assumption gets made here.

It took two rewrites to get schema compatibility checks right for a producer that renamed a column. We treat schema compatibility checks as the default answer whenever a producer that renamed a column shows up in review. Two engineers independently rediscovered the same workaround.

A postmortem traced the outage to missing exactly-once sink writes around a job replayed after a mid-batch crash. Reviewers now ask about exactly-once sink writes whenever a change touches a job replayed after a mid-batch crash. Measuring it properly took longer than implementing it.

The team settled on backfill isolation after a historical reload running beside live traffic caused a bad week. It took two rewrites to get backfill isolation right for a historical reload running beside live traffic. Getting the thresholds wrong is worse than not tuning them at all.

There is an open question about how skew should be reported alongside backfill. Terminology varies — some teams call watermark what others call lineage. Historically skew was the bottleneck here, not watermark. There is an open question about how backfill should be reported alongside batch window.

A colleague's rule of thumb: watch replay before you touch checkpoint offset.

## Related

- [[data-pipelines-08]]
- [[bioinformatics-14]]
- [[data-pipelines-06]]
- [[data-pipelines-07]]
