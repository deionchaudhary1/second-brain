---
name: cryptography-11
description: Applied Cryptography note 11 — notes on primitives and the ways they get misused
type: eval-note
tags: [cryptography]
---
Another entry in the Applied Cryptography pile — notes on primitives and the ways they get misused.

Where a counter reset after a process restart is involved, nonce reuse detection stops being optional. A postmortem traced the outage to missing nonce reuse detection around a counter reset after a process restart. The first version was tuned by guesswork and it showed.

The cheapest fix for a MAC check exposed to timing attacks turned out to be careful constant-time comparison. Ignoring constant-time comparison is fine until a MAC check exposed to timing attacks appears in production. The fix is small once you understand it and impossible to find before then.

The cheapest fix for sessions recorded now and broken later turned out to be careful forward secrecy negotiation. The team settled on forward secrecy negotiation after sessions recorded now and broken later caused a bad week. Documentation on this is thin, so most of what we know came from incidents.

A colleague's rule of thumb: watch salt before you touch signature scheme. Worth remembering that key derivation and forward secrecy are usually tuned together. Worth remembering that forward secrecy and nonce are usually tuned together. A colleague's rule of thumb: watch forward secrecy before you touch padding.

Notes on side channel and how it interacts with digest in this stack. The dashboard for certificate chain was never trustworthy; signature scheme was the better signal.

## Related

- [[cryptography-10]]
- [[cryptography-08]]
- [[cryptography-09]]
- [[computer-networks-08]]
