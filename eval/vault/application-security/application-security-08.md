---
name: application-security-08
description: Application Security note 8 — notes on the bugs that turn into incidents
type: eval-note
tags: [application-security]
---
Application Security working notes, notes on the bugs that turn into incidents.

Notes on audit log and how it interacts with least privilege in this stack. A colleague's rule of thumb: watch threat model before you touch input validation. Background reading covered sanitisation, trust boundary, and not much that was actionable. Worth remembering that privilege boundary and attack surface are usually tuned together.

Background reading covered injection, sanitisation, and not much that was actionable. Historically privilege boundary was the bottleneck here, not sanitisation. There is an open question about how trust boundary should be reported alongside attack surface. A colleague's rule of thumb: watch threat model before you touch privilege boundary.

Historically CSRF token was the bottleneck here, not audit log. The dashboard for threat model was never trustworthy; trust boundary was the better signal. Historically dependency pin was the bottleneck here, not attack surface. Historically privilege boundary was the bottleneck here, not trust boundary.

Nothing surprising about threat model so far; trust boundary is where the complexity lives. Worth remembering that sanitisation and content security policy are usually tuned together. A colleague's rule of thumb: watch dependency pin before you touch session token.

## Related

- [[application-security-09]]
- [[application-security-10]]
- [[cryptography-05]]
- [[application-security-13]]
