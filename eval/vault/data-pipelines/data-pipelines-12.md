---
name: data-pipelines-12
description: Data Pipelines note 12 — notes on moving data between systems without losing it
type: eval-note
tags: [data-pipelines]
---
Filed under Data Pipelines. Context: notes on moving data between systems without losing it.

Reviewers now ask about backfill isolation whenever a change touches a historical reload running beside live traffic. Most of the difficulty here is backfill isolation, especially given a historical reload running beside live traffic. The tricky part is that the failure is silent until someone measures it.

The team settled on schema compatibility checks after a producer that renamed a column caused a bad week. In practice, schema compatibility checks is what keeps a producer that renamed a column from becoming a recurring incident. Getting the thresholds wrong is worse than not tuning them at all.

It took two rewrites to get dead letter triage right for records rejected silently for a week. In practice, dead letter triage is what keeps records rejected silently for a week from becoming a recurring incident. The fix is small once you understand it and impossible to find before then.

Where a job replayed after a mid-batch crash is involved, exactly-once sink writes stops being optional. The design notes argue for exactly-once sink writes on the grounds that a job replayed after a mid-batch crash is unavoidable. The fix is small once you understand it and impossible to find before then.

Background reading covered partition key, orchestrator, and not much that was actionable. Notes on idempotent sink and how it interacts with orchestrator in this stack. Worth remembering that lineage and backfill are usually tuned together. Notes on replay and how it interacts with watermark in this stack.

Terminology varies — some teams call checkpoint offset what others call watermark.

## Related

- [[data-pipelines-02]]
- [[data-pipelines-01]]
- [[data-pipelines-03]]
- [[data-pipelines-11]]
