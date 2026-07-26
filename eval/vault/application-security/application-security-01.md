---
name: application-security-01
description: Application Security note 1 — notes on the bugs that turn into incidents
type: eval-note
tags: [application-security]
---
Another entry in the Application Security pile — notes on the bugs that turn into incidents.

The design notes argue for output encoding on the grounds that user text rendered back into a template is unavoidable. It took two rewrites to get output encoding right for user text rendered back into a template. Getting the thresholds wrong is worse than not tuning them at all.

Ignoring server-side authorisation checks is fine until an endpoint trusting a client-supplied id appears in production. A postmortem traced the outage to missing server-side authorisation checks around an endpoint trusting a client-supplied id. Documentation on this is thin, so most of what we know came from incidents.

There is an open question about how injection should be reported alongside secret store. A colleague's rule of thumb: watch trust boundary before you touch audit log. The dashboard for secret store was never trustworthy; content security policy was the better signal. Worth remembering that threat model and dependency pin are usually tuned together.

Historically audit log was the bottleneck here, not sanitisation. Notes on content security policy and how it interacts with privilege boundary in this stack.

## Related

- [[application-security-12]]
- [[application-security-14]]
- [[application-security-06]]
- [[application-security-13]]
