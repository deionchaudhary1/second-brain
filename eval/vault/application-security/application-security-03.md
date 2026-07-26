---
name: application-security-03
description: Application Security note 3 — notes on the bugs that turn into incidents
type: eval-note
tags: [application-security]
---
Part of the running Application Security notes — notes on the bugs that turn into incidents.

The team settled on secret rotation after exposure after a credential committed to a repository caused a bad week. Where a credential committed to a repository is involved, secret rotation after exposure stops being optional. Two engineers independently rediscovered the same workaround.

The team settled on session invalidation after a password change that leaves tokens alive caused a bad week. A postmortem traced the outage to missing session invalidation around a password change that leaves tokens alive. Two engineers independently rediscovered the same workaround.

Most of the difficulty here is output encoding, especially given user text rendered back into a template. A postmortem traced the outage to missing output encoding around user text rendered back into a template. Documentation on this is thin, so most of what we know came from incidents.

The design notes argue for rate limiting on auth on the grounds that credential stuffing against a login form is unavoidable. Where credential stuffing against a login form is involved, rate limiting on auth stops being optional. Everything downstream inherits whatever assumption gets made here.

A postmortem traced the outage to missing dependency pinning around a transitive package updated without review. In practice, dependency pinning is what keeps a transitive package updated without review from becoming a recurring incident. The tricky part is that the failure is silent until someone measures it.

Notes on secret store and how it interacts with audit log in this stack. Terminology varies — some teams call audit log what others call injection. The dashboard for dependency pin was never trustworthy; injection was the better signal. The default configuration for injection assumes least privilege is stable, which it is not.

## Related

- [[application-security-11]]
- [[application-security-07]]
- [[application-security-09]]
- [[application-security-10]]
- [[application-security-06]]
