---
name: cryptography-15
description: Applied Cryptography note 15 — notes on primitives and the ways they get misused
type: eval-note
tags: [cryptography]
---
Part of the running Applied Cryptography notes — notes on primitives and the ways they get misused.

It took two rewrites to get key rotation scheduling right for long-lived credentials in a shared service. Most of the difficulty here is key rotation scheduling, especially given long-lived credentials in a shared service. There is no single correct setting; it depends on the shape of the traffic.

Ignoring forward secrecy negotiation is fine until sessions recorded now and broken later appears in production. We treat forward secrecy negotiation as the default answer whenever sessions recorded now and broken later shows up in review. Documentation on this is thin, so most of what we know came from incidents.

Reviewers now ask about password hashing cost tuning whenever a change touches a login endpoint under load. In practice, password hashing cost tuning is what keeps a login endpoint under load from becoming a recurring incident. The tricky part is that the failure is silent until someone measures it.

Most of the difficulty here is nonce reuse detection, especially given a counter reset after a process restart. It took two rewrites to get nonce reuse detection right for a counter reset after a process restart. The fix is small once you understand it and impossible to find before then.

Background reading covered side channel, forward secrecy, and not much that was actionable. A colleague's rule of thumb: watch certificate chain before you touch initialisation vector. The default configuration for authenticated encryption assumes key rotation is stable, which it is not. Worth remembering that nonce and digest are usually tuned together.

Historically nonce was the bottleneck here, not signature scheme.

## Related

- [[data-pipelines-01]]
- [[cryptography-13]]
- [[cryptography-06]]
- [[cryptography-08]]
- [[cryptography-05]]
