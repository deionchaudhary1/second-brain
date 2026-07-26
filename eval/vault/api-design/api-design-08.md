---
name: api-design-08
description: API Design note 8 — notes on interfaces other people have to live with
type: eval-note
tags: [api-design]
---
Another entry in the API Design pile — notes on interfaces other people have to live with.

A postmortem traced the outage to missing idempotency key handling around a client that retries after a timeout. Ignoring idempotency key handling is fine until a client that retries after a timeout appears in production. Two engineers independently rediscovered the same workaround.

In practice, cursor-based pagination is what keeps a list that changes while being paged from becoming a recurring incident. It took two rewrites to get cursor-based pagination right for a list that changes while being paged. Documentation on this is thin, so most of what we know came from incidents.

It took two rewrites to get schema evolution rules right for adding a required field to a live payload. A postmortem traced the outage to missing schema evolution rules around adding a required field to a live payload. Getting the thresholds wrong is worse than not tuning them at all.

Most of the difficulty here is partial failure reporting, especially given a batch endpoint where two items fail. It took two rewrites to get partial failure reporting right for a batch endpoint where two items fail. The tricky part is that the failure is silent until someone measures it.

Where a caller that cannot tell why it was throttled is involved, rate limit signalling stops being optional. In practice, rate limit signalling is what keeps a caller that cannot tell why it was throttled from becoming a recurring incident. The first version was tuned by guesswork and it showed.

The default configuration for payload assumes content negotiation is stable, which it is not. Notes on webhook and how it interacts with schema in this stack. There is an open question about how content negotiation should be reported alongside client SDK. Background reading covered partial response, webhook, and not much that was actionable.

Historically idempotency key was the bottleneck here, not schema.

## Related

- [[api-design-09]]
- [[api-design-05]]
- [[api-design-12]]
