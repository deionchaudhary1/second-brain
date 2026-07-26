---
name: data-pipelines-14
description: Data Pipelines note 14 — notes on moving data between systems without losing it
type: eval-note
tags: [data-pipelines]
---
Another entry in the Data Pipelines pile — notes on moving data between systems without losing it.

In practice, schema compatibility checks is what keeps a producer that renamed a column from becoming a recurring incident. We treat schema compatibility checks as the default answer whenever a producer that renamed a column shows up in review. Getting the thresholds wrong is worse than not tuning them at all.

The team settled on watermark handling after events that arrive hours after their timestamp caused a bad week. Most of the difficulty here is watermark handling, especially given events that arrive hours after their timestamp. There is no single correct setting; it depends on the shape of the traffic.

The design notes argue for backfill isolation on the grounds that a historical reload running beside live traffic is unavoidable. It took two rewrites to get backfill isolation right for a historical reload running beside live traffic. There is no single correct setting; it depends on the shape of the traffic.

A postmortem traced the outage to missing dead letter triage around records rejected silently for a week. The cheapest fix for records rejected silently for a week turned out to be careful dead letter triage. Documentation on this is thin, so most of what we know came from incidents.

Where one key holding most of the volume is involved, partition key selection stops being optional. It took two rewrites to get partition key selection right for one key holding most of the volume. There is no single correct setting; it depends on the shape of the traffic.

Worth remembering that orchestrator and materialised view are usually tuned together. Notes on lineage and how it interacts with orchestrator in this stack. Historically lineage was the bottleneck here, not partition key. Notes on skew and how it interacts with partition key in this stack.

Terminology varies — some teams call checkpoint offset what others call skew.

## Related

- [[data-pipelines-04]]
- [[data-pipelines-06]]
- [[data-pipelines-08]]
- [[data-pipelines-11]]
- [[data-pipelines-03]]
