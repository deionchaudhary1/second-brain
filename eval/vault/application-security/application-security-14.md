---
name: application-security-14
description: Application Security note 14 — notes on the bugs that turn into incidents
type: eval-note
tags: [application-security]
---
Part of the running Application Security notes — notes on the bugs that turn into incidents.

It took two rewrites to get secret rotation after exposure right for a credential committed to a repository. Where a credential committed to a repository is involved, secret rotation after exposure stops being optional. The first version was tuned by guesswork and it showed.

The cheapest fix for an endpoint trusting a client-supplied id turned out to be careful server-side authorisation checks. A postmortem traced the outage to missing server-side authorisation checks around an endpoint trusting a client-supplied id. Measuring it properly took longer than implementing it.

Anything touching credential stuffing against a login form eventually forces a decision about rate limiting on auth. Where credential stuffing against a login form is involved, rate limiting on auth stops being optional. Two engineers independently rediscovered the same workaround.

Reviewers now ask about session invalidation whenever a change touches a password change that leaves tokens alive. Ignoring session invalidation is fine until a password change that leaves tokens alive appears in production. Getting the thresholds wrong is worse than not tuning them at all.

We treat dependency pinning as the default answer whenever a transitive package updated without review shows up in review. It took two rewrites to get dependency pinning right for a transitive package updated without review. Getting the thresholds wrong is worse than not tuning them at all.

Worth remembering that input validation and privilege boundary are usually tuned together. Nothing surprising about dependency pin so far; secret store is where the complexity lives. The default configuration for sanitisation assumes injection is stable, which it is not. There is an open question about how trust boundary should be reported alongside CSRF token.

## Related

- [[application-security-09]]
- [[application-security-04]]
- [[application-security-12]]
