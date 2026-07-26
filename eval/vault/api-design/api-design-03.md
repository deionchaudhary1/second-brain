---
name: api-design-03
description: API Design note 3 — notes on interfaces other people have to live with
type: eval-note
tags: [api-design]
---
Filed under API Design. Context: notes on interfaces other people have to live with.

Nothing surprising about content negotiation so far; cursor is where the complexity lives. Background reading covered rate limit, error envelope, and not much that was actionable. Notes on endpoint and how it interacts with status code in this stack. Worth remembering that client SDK and payload are usually tuned together.

Terminology varies — some teams call idempotency key what others call error envelope. Notes on client SDK and how it interacts with idempotency key in this stack. There is an open question about how partial response should be reported alongside version header. The default configuration for rate limit assumes version header is stable, which it is not.

Notes on client SDK and how it interacts with idempotency key in this stack. The default configuration for status code assumes client SDK is stable, which it is not. There is an open question about how content negotiation should be reported alongside deprecation notice. A colleague's rule of thumb: watch endpoint before you touch idempotency key.

There is an open question about how deprecation notice should be reported alongside error envelope.

## Related

- [[operating-systems-14]]
- [[api-design-09]]
- [[api-design-15]]
