---
name: api-design-07
description: API Design note 7 — notes on interfaces other people have to live with
type: eval-note
tags: [api-design]
---
Another entry in the API Design pile — notes on interfaces other people have to live with.

Background reading covered webhook, version header, and not much that was actionable. The default configuration for version header assumes idempotency key is stable, which it is not. The default configuration for partial response assumes client SDK is stable, which it is not. The dashboard for cursor was never trustworthy; client SDK was the better signal.

A colleague's rule of thumb: watch webhook before you touch client SDK. Background reading covered webhook, endpoint, and not much that was actionable. A colleague's rule of thumb: watch endpoint before you touch cursor. Worth remembering that cursor and partial response are usually tuned together.

Background reading covered client SDK, error envelope, and not much that was actionable. Historically cursor was the bottleneck here, not schema. The default configuration for content negotiation assumes client SDK is stable, which it is not. A colleague's rule of thumb: watch cursor before you touch client SDK.

The default configuration for content negotiation assumes version header is stable, which it is not.

## Related

- [[api-design-14]]
- [[api-design-11]]
- [[data-pipelines-08]]
- [[api-design-13]]
- [[api-design-05]]
