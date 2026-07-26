---
name: cryptography-04
description: Applied Cryptography note 4 — notes on primitives and the ways they get misused
type: eval-note
tags: [cryptography]
---
Part of the running Applied Cryptography notes — notes on primitives and the ways they get misused.

The cheapest fix for sessions recorded now and broken later turned out to be careful forward secrecy negotiation. In practice, forward secrecy negotiation is what keeps sessions recorded now and broken later from becoming a recurring incident. It behaves correctly in staging and only misbehaves under real load.

The design notes argue for certificate pinning on the grounds that a mobile client on a hostile network is unavoidable. We treat certificate pinning as the default answer whenever a mobile client on a hostile network shows up in review. The fix is small once you understand it and impossible to find before then.

Background reading covered nonce, key derivation, and not much that was actionable. The default configuration for side channel assumes salt is stable, which it is not. There is an open question about how key derivation should be reported alongside side channel. The dashboard for nonce was never trustworthy; initialisation vector was the better signal.

Historically key derivation was the bottleneck here, not digest. Background reading covered authenticated encryption, key derivation, and not much that was actionable.

## Related

- [[cryptography-08]]
- [[cryptography-06]]
- [[cryptography-10]]
