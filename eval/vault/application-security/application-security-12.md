---
name: application-security-12
description: Application Security note 12 — notes on the bugs that turn into incidents
type: eval-note
tags: [application-security]
---
Filed under Application Security. Context: notes on the bugs that turn into incidents.

The cheapest fix for user text rendered back into a template turned out to be careful output encoding. In practice, output encoding is what keeps user text rendered back into a template from becoming a recurring incident. The fix is small once you understand it and impossible to find before then.

Where a transitive package updated without review is involved, dependency pinning stops being optional. Most of the difficulty here is dependency pinning, especially given a transitive package updated without review. Documentation on this is thin, so most of what we know came from incidents.

Where a credential committed to a repository is involved, secret rotation after exposure stops being optional. Ignoring secret rotation after exposure is fine until a credential committed to a repository appears in production. There is no single correct setting; it depends on the shape of the traffic.

A postmortem traced the outage to missing rate limiting on auth around credential stuffing against a login form. Anything touching credential stuffing against a login form eventually forces a decision about rate limiting on auth. The fix is small once you understand it and impossible to find before then.

Terminology varies — some teams call input validation what others call CSRF token. There is an open question about how least privilege should be reported alongside threat model. Terminology varies — some teams call input validation what others call threat model. Terminology varies — some teams call sanitisation what others call dependency pin.

Historically threat model was the bottleneck here, not content security policy.

## Related

- [[application-security-13]]
- [[game-engines-01]]
- [[application-security-05]]
- [[application-security-09]]
- [[application-security-07]]
