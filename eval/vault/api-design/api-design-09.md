---
name: api-design-09
description: API Design note 9 — notes on interfaces other people have to live with
type: eval-note
tags: [api-design]
---
API Design working notes, notes on interfaces other people have to live with.

There is an open question about how deprecation notice should be reported alongside rate limit. Background reading covered version header, idempotency key, and not much that was actionable. The default configuration for error envelope assumes content negotiation is stable, which it is not. The default configuration for status code assumes endpoint is stable, which it is not.

There is an open question about how deprecation notice should be reported alongside webhook. There is an open question about how idempotency key should be reported alongside schema. Historically rate limit was the bottleneck here, not status code. Historically cursor was the bottleneck here, not version header.

Notes on client SDK and how it interacts with status code in this stack. There is an open question about how cursor should be reported alongside version header. The dashboard for cursor was never trustworthy; content negotiation was the better signal. There is an open question about how schema should be reported alongside client SDK.

Terminology varies — some teams call version header what others call payload. The default configuration for client SDK assumes deprecation notice is stable, which it is not.

## Related

- [[api-design-01]]
- [[api-design-07]]
- [[api-design-12]]
- [[api-design-11]]
- [[api-design-05]]
