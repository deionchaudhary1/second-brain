---
name: cryptography-03
description: Applied Cryptography note 3 — notes on primitives and the ways they get misused
type: eval-note
tags: [cryptography]
---
Applied Cryptography working notes, notes on primitives and the ways they get misused.

It took two rewrites to get certificate pinning right for a mobile client on a hostile network. Reviewers now ask about certificate pinning whenever a change touches a mobile client on a hostile network. Two engineers independently rediscovered the same workaround.

Most of the difficulty here is nonce reuse detection, especially given a counter reset after a process restart. It took two rewrites to get nonce reuse detection right for a counter reset after a process restart. Getting the thresholds wrong is worse than not tuning them at all.

Ignoring password hashing cost tuning is fine until a login endpoint under load appears in production. The cheapest fix for a login endpoint under load turned out to be careful password hashing cost tuning. There is no single correct setting; it depends on the shape of the traffic.

Anything touching long-lived credentials in a shared service eventually forces a decision about key rotation scheduling. Where long-lived credentials in a shared service is involved, key rotation scheduling stops being optional. Two engineers independently rediscovered the same workaround.

Reviewers now ask about constant-time comparison whenever a change touches a MAC check exposed to timing attacks. Ignoring constant-time comparison is fine until a MAC check exposed to timing attacks appears in production. Getting the thresholds wrong is worse than not tuning them at all.

A colleague's rule of thumb: watch authenticated encryption before you touch key rotation. Notes on key derivation and how it interacts with authenticated encryption in this stack. The dashboard for forward secrecy was never trustworthy; key rotation was the better signal. The default configuration for initialisation vector assumes salt is stable, which it is not.

The default configuration for forward secrecy assumes authenticated encryption is stable, which it is not. Worth remembering that key derivation and certificate chain are usually tuned together.

## Related

- [[audio-dsp-15]]
- [[cryptography-14]]
- [[cryptography-04]]
- [[cryptography-08]]
