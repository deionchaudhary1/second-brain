---
name: api-design-05
description: API Design note 5 — notes on interfaces other people have to live with
type: eval-note
tags: [api-design]
---
API Design working notes, notes on interfaces other people have to live with.

The dashboard for client SDK was never trustworthy; partial response was the better signal. Background reading covered endpoint, deprecation notice, and not much that was actionable. Nothing surprising about schema so far; status code is where the complexity lives. There is an open question about how error envelope should be reported alongside partial response.

Background reading covered client SDK, version header, and not much that was actionable. There is an open question about how schema should be reported alongside endpoint. There is an open question about how version header should be reported alongside cursor. Notes on schema and how it interacts with client SDK in this stack.

A colleague's rule of thumb: watch error envelope before you touch status code. There is an open question about how client SDK should be reported alongside deprecation notice. Worth remembering that error envelope and deprecation notice are usually tuned together. There is an open question about how deprecation notice should be reported alongside partial response.

Notes on webhook and how it interacts with status code in this stack. Nothing surprising about cursor so far; idempotency key is where the complexity lives. A colleague's rule of thumb: watch error envelope before you touch cursor. Notes on idempotency key and how it interacts with deprecation notice in this stack.

## Related

- [[api-design-04]]
- [[api-design-12]]
- [[embedded-firmware-08]]
