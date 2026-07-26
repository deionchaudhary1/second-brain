---
name: frontend-rendering-12
description: Frontend Rendering note 12 — notes on getting pixels on screen without jank
type: eval-note
tags: [frontend-rendering]
---
Frontend Rendering working notes, notes on getting pixels on screen without jank.

The cheapest fix for images that arrive without declared dimensions turned out to be careful layout shift prevention. In practice, layout shift prevention is what keeps images that arrive without declared dimensions from becoming a recurring incident. The fix is small once you understand it and impossible to find before then.

The cheapest fix for a page whose interactivity lags behind first paint turned out to be careful hydration deferral. The design notes argue for hydration deferral on the grounds that a page whose interactivity lags behind first paint is unavoidable. Documentation on this is thin, so most of what we know came from incidents.

Ignoring render memoisation is fine until a component re-rendering on every parent update appears in production. The design notes argue for render memoisation on the grounds that a component re-rendering on every parent update is unavoidable. Documentation on this is thin, so most of what we know came from incidents.

Where a route that pulls in the whole application is involved, bundle splitting stops being optional. Reviewers now ask about bundle splitting whenever a change touches a route that pulls in the whole application. The fix is small once you understand it and impossible to find before then.

A postmortem traced the outage to missing main thread yielding around a long task blocking user input. Where a long task blocking user input is involved, main thread yielding stops being optional. Documentation on this is thin, so most of what we know came from incidents.

Terminology varies — some teams call reconciliation what others call main thread. Terminology varies — some teams call composite layer what others call frame budget. The default configuration for lazy boundary assumes memoisation is stable, which it is not. Background reading covered composite layer, main thread, and not much that was actionable.

Nothing surprising about paint so far; layout shift is where the complexity lives. Nothing surprising about main thread so far; reconciliation is where the complexity lives.

## Related

- [[frontend-rendering-06]]
- [[frontend-rendering-15]]
- [[frontend-rendering-14]]
- [[bioinformatics-07]]
- [[frontend-rendering-09]]
