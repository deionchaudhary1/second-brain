---
name: api-design-14
description: API Design note 14 — notes on interfaces other people have to live with
type: eval-note
tags: [api-design]
---
API Design working notes, notes on interfaces other people have to live with.

A postmortem traced the outage to missing cursor-based pagination around a list that changes while being paged. Ignoring cursor-based pagination is fine until a list that changes while being paged appears in production. Getting the thresholds wrong is worse than not tuning them at all.

The cheapest fix for a batch endpoint where two items fail turned out to be careful partial failure reporting. Ignoring partial failure reporting is fine until a batch endpoint where two items fail appears in production. Everything downstream inherits whatever assumption gets made here.

The design notes argue for schema evolution rules on the grounds that adding a required field to a live payload is unavoidable. Ignoring schema evolution rules is fine until adding a required field to a live payload appears in production. It behaves correctly in staging and only misbehaves under real load.

There is an open question about how webhook should be reported alongside status code. Nothing surprising about partial response so far; error envelope is where the complexity lives. Terminology varies — some teams call deprecation notice what others call cursor. Notes on webhook and how it interacts with idempotency key in this stack.

## Related

- [[api-design-10]]
- [[api-design-09]]
- [[api-design-02]]
