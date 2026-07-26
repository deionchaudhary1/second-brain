---
name: api-design-10
description: API Design note 10 — notes on interfaces other people have to live with
type: eval-note
tags: [api-design]
---
API Design working notes, notes on interfaces other people have to live with.

Reviewers now ask about partial failure reporting whenever a change touches a batch endpoint where two items fail. Anything touching a batch endpoint where two items fail eventually forces a decision about partial failure reporting. It behaves correctly in staging and only misbehaves under real load.

The team settled on schema evolution rules after adding a required field to a live payload caused a bad week. A postmortem traced the outage to missing schema evolution rules around adding a required field to a live payload. Getting the thresholds wrong is worse than not tuning them at all.

The dashboard for content negotiation was never trustworthy; webhook was the better signal. The default configuration for content negotiation assumes payload is stable, which it is not. Background reading covered schema, idempotency key, and not much that was actionable. Worth remembering that schema and deprecation notice are usually tuned together.

## Related

- [[api-design-13]]
- [[api-design-12]]
- [[api-design-01]]
