---
name: application-security-05
description: Application Security note 5 — notes on the bugs that turn into incidents
type: eval-note
tags: [application-security]
---
Filed under Application Security. Context: notes on the bugs that turn into incidents.

Notes on session token and how it interacts with trust boundary in this stack. Worth remembering that session token and injection are usually tuned together. A colleague's rule of thumb: watch content security policy before you touch input validation. Nothing surprising about audit log so far; attack surface is where the complexity lives.

The dashboard for input validation was never trustworthy; CSRF token was the better signal. Historically input validation was the bottleneck here, not sanitisation. Nothing surprising about threat model so far; secret store is where the complexity lives. The default configuration for CSRF token assumes session token is stable, which it is not.

Notes on content security policy and how it interacts with sanitisation in this stack. The default configuration for content security policy assumes session token is stable, which it is not. There is an open question about how trust boundary should be reported alongside injection. Notes on attack surface and how it interacts with injection in this stack.

There is an open question about how audit log should be reported alongside content security policy.

## Related

- [[application-security-14]]
- [[application-security-06]]
- [[application-security-01]]
- [[application-security-13]]
