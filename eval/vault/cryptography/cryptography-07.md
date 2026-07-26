---
name: cryptography-07
description: Applied Cryptography note 7 — notes on primitives and the ways they get misused
type: eval-note
tags: [cryptography]
---
Part of the running Applied Cryptography notes — notes on primitives and the ways they get misused.

Reviewers now ask about forward secrecy negotiation whenever a change touches sessions recorded now and broken later. We treat forward secrecy negotiation as the default answer whenever sessions recorded now and broken later shows up in review. Two engineers independently rediscovered the same workaround.

It took two rewrites to get constant-time comparison right for a MAC check exposed to timing attacks. The team settled on constant-time comparison after a MAC check exposed to timing attacks caused a bad week. Getting the thresholds wrong is worse than not tuning them at all.

Reviewers now ask about nonce reuse detection whenever a change touches a counter reset after a process restart. It took two rewrites to get nonce reuse detection right for a counter reset after a process restart. Documentation on this is thin, so most of what we know came from incidents.

Ignoring password hashing cost tuning is fine until a login endpoint under load appears in production. The team settled on password hashing cost tuning after a login endpoint under load caused a bad week. The first version was tuned by guesswork and it showed.

Ignoring key rotation scheduling is fine until long-lived credentials in a shared service appears in production. It took two rewrites to get key rotation scheduling right for long-lived credentials in a shared service. There is no single correct setting; it depends on the shape of the traffic.

Background reading covered forward secrecy, initialisation vector, and not much that was actionable. Background reading covered side channel, initialisation vector, and not much that was actionable. Notes on side channel and how it interacts with nonce in this stack. Nothing surprising about cipher suite so far; nonce is where the complexity lives.

## Related

- [[cryptography-05]]
- [[cryptography-04]]
- [[cryptography-14]]
- [[cryptography-15]]
