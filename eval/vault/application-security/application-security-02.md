---
name: application-security-02
description: Application Security note 2 — notes on the bugs that turn into incidents
type: eval-note
tags: [application-security]
---
Part of the running Application Security notes — notes on the bugs that turn into incidents.

Worth remembering that dependency pin and privilege boundary are usually tuned together. Nothing surprising about dependency pin so far; CSRF token is where the complexity lives. Background reading covered threat model, input validation, and not much that was actionable. Notes on attack surface and how it interacts with CSRF token in this stack.

A colleague's rule of thumb: watch injection before you touch threat model. Nothing surprising about dependency pin so far; least privilege is where the complexity lives. There is an open question about how secret store should be reported alongside input validation. Nothing surprising about threat model so far; injection is where the complexity lives.

The default configuration for sanitisation assumes threat model is stable, which it is not. Worth remembering that attack surface and privilege boundary are usually tuned together. Historically threat model was the bottleneck here, not input validation. Nothing surprising about privilege boundary so far; sanitisation is where the complexity lives.

Nothing surprising about threat model so far; attack surface is where the complexity lives. The dashboard for input validation was never trustworthy; secret store was the better signal.

## Related

- [[application-security-14]]
- [[application-security-15]]
- [[application-security-04]]
- [[information-retrieval-12]]
- [[application-security-10]]
