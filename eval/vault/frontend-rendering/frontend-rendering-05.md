---
name: frontend-rendering-05
description: Frontend Rendering note 5 — notes on getting pixels on screen without jank
type: eval-note
tags: [frontend-rendering]
---
Frontend Rendering working notes, notes on getting pixels on screen without jank.

The cheapest fix for a page whose interactivity lags behind first paint turned out to be careful hydration deferral. Where a page whose interactivity lags behind first paint is involved, hydration deferral stops being optional. Two engineers independently rediscovered the same workaround.

Most of the difficulty here is render memoisation, especially given a component re-rendering on every parent update. Anything touching a component re-rendering on every parent update eventually forces a decision about render memoisation. Documentation on this is thin, so most of what we know came from incidents.

Where a route that pulls in the whole application is involved, bundle splitting stops being optional. The team settled on bundle splitting after a route that pulls in the whole application caused a bad week. The tricky part is that the failure is silent until someone measures it.

The cheapest fix for a long task blocking user input turned out to be careful main thread yielding. Anything touching a long task blocking user input eventually forces a decision about main thread yielding. There is no single correct setting; it depends on the shape of the traffic.

The dashboard for critical path was never trustworthy; bundle was the better signal. A colleague's rule of thumb: watch memoisation before you touch frame budget. Nothing surprising about style recalculation so far; paint is where the complexity lives. Terminology varies — some teams call main thread what others call frame budget.

## Related

- [[information-retrieval-14]]
- [[frontend-rendering-02]]
- [[frontend-rendering-11]]
- [[frontend-rendering-15]]
- [[frontend-rendering-04]]
