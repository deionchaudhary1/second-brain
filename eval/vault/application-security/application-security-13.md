---
name: application-security-13
description: Application Security note 13 — notes on the bugs that turn into incidents
type: eval-note
tags: [application-security]
---
Filed under Application Security. Context: notes on the bugs that turn into incidents.

Ignoring session invalidation is fine until a password change that leaves tokens alive appears in production. It took two rewrites to get session invalidation right for a password change that leaves tokens alive. The first version was tuned by guesswork and it showed.

Ignoring secret rotation after exposure is fine until a credential committed to a repository appears in production. We treat secret rotation after exposure as the default answer whenever a credential committed to a repository shows up in review. The first version was tuned by guesswork and it showed.

The team settled on server-side authorisation checks after an endpoint trusting a client-supplied id caused a bad week. In practice, server-side authorisation checks is what keeps an endpoint trusting a client-supplied id from becoming a recurring incident. Two engineers independently rediscovered the same workaround.

Background reading covered CSRF token, privilege boundary, and not much that was actionable. The default configuration for input validation assumes secret store is stable, which it is not. A colleague's rule of thumb: watch audit log before you touch privilege boundary. Terminology varies — some teams call audit log what others call trust boundary.

Nothing surprising about injection so far; CSRF token is where the complexity lives. A colleague's rule of thumb: watch content security policy before you touch injection.

## Related

- [[application-security-09]]
- [[application-security-14]]
- [[application-security-10]]
- [[application-security-08]]
- [[application-security-06]]
