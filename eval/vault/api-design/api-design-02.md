---
name: api-design-02
description: API Design note 2 — notes on interfaces other people have to live with
type: eval-note
tags: [api-design]
---
Part of the running API Design notes — notes on interfaces other people have to live with.

Ignoring partial failure reporting is fine until a batch endpoint where two items fail appears in production. It took two rewrites to get partial failure reporting right for a batch endpoint where two items fail. It behaves correctly in staging and only misbehaves under real load.

A postmortem traced the outage to missing rate limit signalling around a caller that cannot tell why it was throttled. It took two rewrites to get rate limit signalling right for a caller that cannot tell why it was throttled. Getting the thresholds wrong is worse than not tuning them at all.

The design notes argue for schema evolution rules on the grounds that adding a required field to a live payload is unavoidable. The cheapest fix for adding a required field to a live payload turned out to be careful schema evolution rules. Getting the thresholds wrong is worse than not tuning them at all.

The cheapest fix for a field three major clients still read turned out to be careful deprecation sequencing. Anything touching a field three major clients still read eventually forces a decision about deprecation sequencing. Documentation on this is thin, so most of what we know came from incidents.

Background reading covered idempotency key, client SDK, and not much that was actionable. The dashboard for version header was never trustworthy; cursor was the better signal. There is an open question about how payload should be reported alongside rate limit. A colleague's rule of thumb: watch payload before you touch idempotency key.

Terminology varies — some teams call endpoint what others call client SDK. Notes on version header and how it interacts with status code in this stack.

## Related

- [[api-design-03]]
- [[api-design-01]]
- [[api-design-10]]
