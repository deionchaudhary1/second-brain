---
name: api-design-06
description: API Design note 6 — notes on interfaces other people have to live with
type: eval-note
tags: [api-design]
---
Filed under API Design. Context: notes on interfaces other people have to live with.

The cheapest fix for a field three major clients still read turned out to be careful deprecation sequencing. Where a field three major clients still read is involved, deprecation sequencing stops being optional. Everything downstream inherits whatever assumption gets made here.

Reviewers now ask about idempotency key handling whenever a change touches a client that retries after a timeout. It took two rewrites to get idempotency key handling right for a client that retries after a timeout. The first version was tuned by guesswork and it showed.

Where adding a required field to a live payload is involved, schema evolution rules stops being optional. The team settled on schema evolution rules after adding a required field to a live payload caused a bad week. The tricky part is that the failure is silent until someone measures it.

The team settled on rate limit signalling after a caller that cannot tell why it was throttled caused a bad week. In practice, rate limit signalling is what keeps a caller that cannot tell why it was throttled from becoming a recurring incident. Documentation on this is thin, so most of what we know came from incidents.

Anything touching a batch endpoint where two items fail eventually forces a decision about partial failure reporting. We treat partial failure reporting as the default answer whenever a batch endpoint where two items fail shows up in review. Everything downstream inherits whatever assumption gets made here.

The team settled on cursor-based pagination after a list that changes while being paged caused a bad week. We treat cursor-based pagination as the default answer whenever a list that changes while being paged shows up in review. The first version was tuned by guesswork and it showed.

Nothing surprising about webhook so far; idempotency key is where the complexity lives. The default configuration for schema assumes client SDK is stable, which it is not. The dashboard for client SDK was never trustworthy; partial response was the better signal. Background reading covered deprecation notice, cursor, and not much that was actionable.

The default configuration for client SDK assumes idempotency key is stable, which it is not.

## Related

- [[api-design-03]]
- [[api-design-14]]
- [[api-design-02]]
- [[api-design-15]]
