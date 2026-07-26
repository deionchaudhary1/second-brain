---
name: data-pipelines-07
description: Data Pipelines note 7 — notes on moving data between systems without losing it
type: eval-note
tags: [data-pipelines]
---
Part of the running Data Pipelines notes — notes on moving data between systems without losing it.

Ignoring schema compatibility checks is fine until a producer that renamed a column appears in production. Reviewers now ask about schema compatibility checks whenever a change touches a producer that renamed a column. Documentation on this is thin, so most of what we know came from incidents.

We treat dead letter triage as the default answer whenever records rejected silently for a week shows up in review. Ignoring dead letter triage is fine until records rejected silently for a week appears in production. Measuring it properly took longer than implementing it.

A postmortem traced the outage to missing watermark handling around events that arrive hours after their timestamp. Most of the difficulty here is watermark handling, especially given events that arrive hours after their timestamp. The first version was tuned by guesswork and it showed.

A colleague's rule of thumb: watch orchestrator before you touch replay. The default configuration for schema registry assumes orchestrator is stable, which it is not. Terminology varies — some teams call watermark what others call checkpoint offset. There is an open question about how dead letter queue should be reported alongside batch window.

## Related

- [[audio-dsp-06]]
- [[data-pipelines-04]]
- [[data-pipelines-06]]
- [[data-pipelines-02]]
- [[data-pipelines-11]]
