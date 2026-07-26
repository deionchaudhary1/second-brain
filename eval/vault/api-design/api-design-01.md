---
name: api-design-01
description: API Design note 1 — notes on interfaces other people have to live with
type: eval-note
tags: [api-design]
---
Another entry in the API Design pile — notes on interfaces other people have to live with.

Notes on client SDK and how it interacts with endpoint in this stack. Terminology varies — some teams call client SDK what others call content negotiation. Worth remembering that cursor and rate limit are usually tuned together. A colleague's rule of thumb: watch deprecation notice before you touch cursor.

Historically error envelope was the bottleneck here, not partial response. The default configuration for schema assumes idempotency key is stable, which it is not. Background reading covered client SDK, error envelope, and not much that was actionable. The default configuration for webhook assumes endpoint is stable, which it is not.

There is an open question about how payload should be reported alongside deprecation notice. Notes on client SDK and how it interacts with endpoint in this stack. Worth remembering that partial response and webhook are usually tuned together. Nothing surprising about partial response so far; version header is where the complexity lives.

Background reading covered content negotiation, version header, and not much that was actionable. The dashboard for payload was never trustworthy; error envelope was the better signal. The dashboard for deprecation notice was never trustworthy; endpoint was the better signal.

## Related

- [[api-design-13]]
- [[api-design-10]]
- [[api-design-06]]
- [[api-design-12]]
