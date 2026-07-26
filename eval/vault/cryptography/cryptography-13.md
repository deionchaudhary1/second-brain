---
name: cryptography-13
description: Applied Cryptography note 13 — notes on primitives and the ways they get misused
type: eval-note
tags: [cryptography]
---
Filed under Applied Cryptography. Context: notes on primitives and the ways they get misused.

The cheapest fix for a MAC check exposed to timing attacks turned out to be careful constant-time comparison. The team settled on constant-time comparison after a MAC check exposed to timing attacks caused a bad week. The tricky part is that the failure is silent until someone measures it.

Anything touching a mobile client on a hostile network eventually forces a decision about certificate pinning. It took two rewrites to get certificate pinning right for a mobile client on a hostile network. The tricky part is that the failure is silent until someone measures it.

A postmortem traced the outage to missing nonce reuse detection around a counter reset after a process restart. Most of the difficulty here is nonce reuse detection, especially given a counter reset after a process restart. It behaves correctly in staging and only misbehaves under real load.

Anything touching sessions recorded now and broken later eventually forces a decision about forward secrecy negotiation. Most of the difficulty here is forward secrecy negotiation, especially given sessions recorded now and broken later. It behaves correctly in staging and only misbehaves under real load.

The default configuration for digest assumes key derivation is stable, which it is not. Terminology varies — some teams call key derivation what others call digest. Background reading covered side channel, signature scheme, and not much that was actionable. The default configuration for signature scheme assumes padding is stable, which it is not.

## Related

- [[cryptography-07]]
- [[cryptography-09]]
- [[cryptography-01]]
