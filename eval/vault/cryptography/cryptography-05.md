---
name: cryptography-05
description: Applied Cryptography note 5 — notes on primitives and the ways they get misused
type: eval-note
tags: [cryptography]
---
Another entry in the Applied Cryptography pile — notes on primitives and the ways they get misused.

The team settled on forward secrecy negotiation after sessions recorded now and broken later caused a bad week. Anything touching sessions recorded now and broken later eventually forces a decision about forward secrecy negotiation. There is no single correct setting; it depends on the shape of the traffic.

We treat key rotation scheduling as the default answer whenever long-lived credentials in a shared service shows up in review. Reviewers now ask about key rotation scheduling whenever a change touches long-lived credentials in a shared service. The tricky part is that the failure is silent until someone measures it.

A postmortem traced the outage to missing certificate pinning around a mobile client on a hostile network. It took two rewrites to get certificate pinning right for a mobile client on a hostile network. The first version was tuned by guesswork and it showed.

Terminology varies — some teams call key derivation what others call digest. The dashboard for key rotation was never trustworthy; authenticated encryption was the better signal. The dashboard for authenticated encryption was never trustworthy; key derivation was the better signal. Background reading covered authenticated encryption, cipher suite, and not much that was actionable.

## Related

- [[cryptography-08]]
- [[cryptography-10]]
- [[cryptography-07]]
