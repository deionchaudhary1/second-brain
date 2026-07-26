---
name: application-security-11
description: Application Security note 11 — notes on the bugs that turn into incidents
type: eval-note
tags: [application-security]
---
Another entry in the Application Security pile — notes on the bugs that turn into incidents.

We treat rate limiting on auth as the default answer whenever credential stuffing against a login form shows up in review. Reviewers now ask about rate limiting on auth whenever a change touches credential stuffing against a login form. Measuring it properly took longer than implementing it.

Most of the difficulty here is session invalidation, especially given a password change that leaves tokens alive. The team settled on session invalidation after a password change that leaves tokens alive caused a bad week. The first version was tuned by guesswork and it showed.

The design notes argue for secret rotation after exposure on the grounds that a credential committed to a repository is unavoidable. Anything touching a credential committed to a repository eventually forces a decision about secret rotation after exposure. The first version was tuned by guesswork and it showed.

We treat dependency pinning as the default answer whenever a transitive package updated without review shows up in review. The team settled on dependency pinning after a transitive package updated without review caused a bad week. The fix is small once you understand it and impossible to find before then.

It took two rewrites to get output encoding right for user text rendered back into a template. Anything touching user text rendered back into a template eventually forces a decision about output encoding. The tricky part is that the failure is silent until someone measures it.

Terminology varies — some teams call trust boundary what others call session token. Worth remembering that session token and CSRF token are usually tuned together. Historically privilege boundary was the bottleneck here, not audit log. Nothing surprising about sanitisation so far; input validation is where the complexity lives.

## Related

- [[application-security-07]]
- [[application-security-13]]
- [[application-security-12]]
- [[application-security-04]]
