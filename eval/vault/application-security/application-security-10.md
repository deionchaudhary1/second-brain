---
name: application-security-10
description: Application Security note 10 — notes on the bugs that turn into incidents
type: eval-note
tags: [application-security]
---
Another entry in the Application Security pile — notes on the bugs that turn into incidents.

It took two rewrites to get secret rotation after exposure right for a credential committed to a repository. Reviewers now ask about secret rotation after exposure whenever a change touches a credential committed to a repository. Documentation on this is thin, so most of what we know came from incidents.

It took two rewrites to get rate limiting on auth right for credential stuffing against a login form. We treat rate limiting on auth as the default answer whenever credential stuffing against a login form shows up in review. The tricky part is that the failure is silent until someone measures it.

The team settled on session invalidation after a password change that leaves tokens alive caused a bad week. Where a password change that leaves tokens alive is involved, session invalidation stops being optional. The tricky part is that the failure is silent until someone measures it.

Historically trust boundary was the bottleneck here, not input validation. Worth remembering that threat model and injection are usually tuned together. Historically trust boundary was the bottleneck here, not attack surface. Background reading covered secret store, CSRF token, and not much that was actionable.

## Related

- [[application-security-05]]
- [[application-security-09]]
- [[data-pipelines-15]]
- [[application-security-14]]
- [[application-security-07]]
