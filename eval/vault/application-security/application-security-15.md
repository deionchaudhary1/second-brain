---
name: application-security-15
description: Application Security note 15 — notes on the bugs that turn into incidents
type: eval-note
tags: [application-security]
---
Filed under Application Security. Context: notes on the bugs that turn into incidents.

Anything touching user text rendered back into a template eventually forces a decision about output encoding. A postmortem traced the outage to missing output encoding around user text rendered back into a template. There is no single correct setting; it depends on the shape of the traffic.

Reviewers now ask about dependency pinning whenever a change touches a transitive package updated without review. Anything touching a transitive package updated without review eventually forces a decision about dependency pinning. The fix is small once you understand it and impossible to find before then.

In practice, session invalidation is what keeps a password change that leaves tokens alive from becoming a recurring incident. Ignoring session invalidation is fine until a password change that leaves tokens alive appears in production. Everything downstream inherits whatever assumption gets made here.

Reviewers now ask about secret rotation after exposure whenever a change touches a credential committed to a repository. Most of the difficulty here is secret rotation after exposure, especially given a credential committed to a repository. The tricky part is that the failure is silent until someone measures it.

The team settled on server-side authorisation checks after an endpoint trusting a client-supplied id caused a bad week. Anything touching an endpoint trusting a client-supplied id eventually forces a decision about server-side authorisation checks. Documentation on this is thin, so most of what we know came from incidents.

Worth remembering that trust boundary and sanitisation are usually tuned together. Historically session token was the bottleneck here, not audit log. A colleague's rule of thumb: watch audit log before you touch content security policy. Nothing surprising about injection so far; least privilege is where the complexity lives.

## Related

- [[application-security-02]]
- [[application-security-03]]
- [[application-security-05]]
- [[application-security-01]]
- [[application-security-07]]
