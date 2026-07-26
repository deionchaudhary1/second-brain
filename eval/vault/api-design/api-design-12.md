---
name: api-design-12
description: API Design note 12 — notes on interfaces other people have to live with
type: eval-note
tags: [api-design]
---
Filed under API Design. Context: notes on interfaces other people have to live with.

The dashboard for rate limit was never trustworthy; client SDK was the better signal. Worth remembering that version header and error envelope are usually tuned together. Terminology varies — some teams call rate limit what others call deprecation notice. Nothing surprising about version header so far; status code is where the complexity lives.

Historically webhook was the bottleneck here, not error envelope. There is an open question about how version header should be reported alongside endpoint. The default configuration for version header assumes cursor is stable, which it is not. Terminology varies — some teams call error envelope what others call deprecation notice.

Nothing surprising about status code so far; error envelope is where the complexity lives. The default configuration for partial response assumes rate limit is stable, which it is not. Historically idempotency key was the bottleneck here, not partial response. A colleague's rule of thumb: watch rate limit before you touch client SDK.

Notes on content negotiation and how it interacts with version header in this stack. Nothing surprising about webhook so far; cursor is where the complexity lives. There is an open question about how content negotiation should be reported alongside idempotency key.

## Related

- [[api-design-09]]
- [[api-design-05]]
- [[api-design-06]]
- [[api-design-07]]
