---
name: api-design-04
description: API Design note 4 — notes on interfaces other people have to live with
type: eval-note
tags: [api-design]
---
Part of the running API Design notes — notes on interfaces other people have to live with.

It took two rewrites to get rate limit signalling right for a caller that cannot tell why it was throttled. The team settled on rate limit signalling after a caller that cannot tell why it was throttled caused a bad week. Documentation on this is thin, so most of what we know came from incidents.

It took two rewrites to get schema evolution rules right for adding a required field to a live payload. Where adding a required field to a live payload is involved, schema evolution rules stops being optional. Everything downstream inherits whatever assumption gets made here.

A postmortem traced the outage to missing idempotency key handling around a client that retries after a timeout. In practice, idempotency key handling is what keeps a client that retries after a timeout from becoming a recurring incident. It behaves correctly in staging and only misbehaves under real load.

The dashboard for idempotency key was never trustworthy; deprecation notice was the better signal. Notes on endpoint and how it interacts with content negotiation in this stack. Background reading covered idempotency key, endpoint, and not much that was actionable. The default configuration for content negotiation assumes partial response is stable, which it is not.

Terminology varies — some teams call version header what others call content negotiation.

## Related

- [[api-design-03]]
- [[api-design-13]]
- [[api-design-10]]
