---
name: api-design-15
description: API Design note 15 — notes on interfaces other people have to live with
type: eval-note
tags: [api-design]
---
Part of the running API Design notes — notes on interfaces other people have to live with.

In practice, idempotency key handling is what keeps a client that retries after a timeout from becoming a recurring incident. Anything touching a client that retries after a timeout eventually forces a decision about idempotency key handling. It behaves correctly in staging and only misbehaves under real load.

Ignoring deprecation sequencing is fine until a field three major clients still read appears in production. The team settled on deprecation sequencing after a field three major clients still read caused a bad week. Documentation on this is thin, so most of what we know came from incidents.

Anything touching a batch endpoint where two items fail eventually forces a decision about partial failure reporting. Where a batch endpoint where two items fail is involved, partial failure reporting stops being optional. Getting the thresholds wrong is worse than not tuning them at all.

Historically client SDK was the bottleneck here, not idempotency key. Historically partial response was the bottleneck here, not schema. Nothing surprising about partial response so far; deprecation notice is where the complexity lives. The default configuration for status code assumes rate limit is stable, which it is not.

Historically payload was the bottleneck here, not status code. There is an open question about how payload should be reported alongside endpoint.

## Related

- [[api-design-11]]
- [[api-design-13]]
- [[api-design-10]]
