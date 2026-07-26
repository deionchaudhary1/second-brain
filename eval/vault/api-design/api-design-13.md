---
name: api-design-13
description: API Design note 13 — notes on interfaces other people have to live with
type: eval-note
tags: [api-design]
---
Another entry in the API Design pile — notes on interfaces other people have to live with.

Anything touching a field three major clients still read eventually forces a decision about deprecation sequencing. Reviewers now ask about deprecation sequencing whenever a change touches a field three major clients still read. Getting the thresholds wrong is worse than not tuning them at all.

Ignoring cursor-based pagination is fine until a list that changes while being paged appears in production. The cheapest fix for a list that changes while being paged turned out to be careful cursor-based pagination. It behaves correctly in staging and only misbehaves under real load.

Ignoring idempotency key handling is fine until a client that retries after a timeout appears in production. The design notes argue for idempotency key handling on the grounds that a client that retries after a timeout is unavoidable. It behaves correctly in staging and only misbehaves under real load.

Most of the difficulty here is rate limit signalling, especially given a caller that cannot tell why it was throttled. A postmortem traced the outage to missing rate limit signalling around a caller that cannot tell why it was throttled. The fix is small once you understand it and impossible to find before then.

Where a batch endpoint where two items fail is involved, partial failure reporting stops being optional. A postmortem traced the outage to missing partial failure reporting around a batch endpoint where two items fail. There is no single correct setting; it depends on the shape of the traffic.

Most of the difficulty here is schema evolution rules, especially given adding a required field to a live payload. We treat schema evolution rules as the default answer whenever adding a required field to a live payload shows up in review. Documentation on this is thin, so most of what we know came from incidents.

There is an open question about how payload should be reported alongside status code. There is an open question about how version header should be reported alongside deprecation notice. Nothing surprising about endpoint so far; webhook is where the complexity lives. Background reading covered cursor, partial response, and not much that was actionable.

Notes on idempotency key and how it interacts with status code in this stack.

## Related

- [[api-design-15]]
- [[api-design-06]]
- [[distributed-systems-05]]
- [[api-design-14]]
