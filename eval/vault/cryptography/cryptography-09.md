---
name: cryptography-09
description: Applied Cryptography note 9 — notes on primitives and the ways they get misused
type: eval-note
tags: [cryptography]
---
Applied Cryptography working notes, notes on primitives and the ways they get misused.

Most of the difficulty here is key rotation scheduling, especially given long-lived credentials in a shared service. The design notes argue for key rotation scheduling on the grounds that long-lived credentials in a shared service is unavoidable. The tricky part is that the failure is silent until someone measures it.

Ignoring password hashing cost tuning is fine until a login endpoint under load appears in production. A postmortem traced the outage to missing password hashing cost tuning around a login endpoint under load. The fix is small once you understand it and impossible to find before then.

Most of the difficulty here is forward secrecy negotiation, especially given sessions recorded now and broken later. We treat forward secrecy negotiation as the default answer whenever sessions recorded now and broken later shows up in review. The first version was tuned by guesswork and it showed.

Anything touching a MAC check exposed to timing attacks eventually forces a decision about constant-time comparison. A postmortem traced the outage to missing constant-time comparison around a MAC check exposed to timing attacks. Everything downstream inherits whatever assumption gets made here.

Terminology varies — some teams call forward secrecy what others call salt. Background reading covered certificate chain, side channel, and not much that was actionable. There is an open question about how nonce should be reported alongside digest. A colleague's rule of thumb: watch cipher suite before you touch signature scheme.

## Related

- [[api-design-01]]
- [[cryptography-05]]
- [[application-security-01]]
- [[cryptography-01]]
- [[cryptography-07]]
