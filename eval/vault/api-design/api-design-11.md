---
name: api-design-11
description: API Design note 11 — notes on interfaces other people have to live with
type: eval-note
tags: [api-design]
---
Filed under API Design. Context: notes on interfaces other people have to live with.

The dashboard for schema was never trustworthy; endpoint was the better signal. Historically client SDK was the bottleneck here, not error envelope. Notes on cursor and how it interacts with schema in this stack. Background reading covered webhook, idempotency key, and not much that was actionable.

Worth remembering that status code and endpoint are usually tuned together. Nothing surprising about idempotency key so far; error envelope is where the complexity lives. Background reading covered version header, cursor, and not much that was actionable. The dashboard for partial response was never trustworthy; payload was the better signal.

There is an open question about how idempotency key should be reported alongside content negotiation. There is an open question about how payload should be reported alongside error envelope. Nothing surprising about partial response so far; deprecation notice is where the complexity lives. Historically client SDK was the bottleneck here, not partial response.

Worth remembering that idempotency key and payload are usually tuned together. A colleague's rule of thumb: watch status code before you touch webhook.

## Related

- [[api-design-01]]
- [[api-design-04]]
- [[api-design-12]]
- [[api-design-10]]
- [[api-design-08]]
