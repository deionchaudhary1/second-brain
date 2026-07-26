---
name: frontend-rendering-10
description: Frontend Rendering note 10 — notes on getting pixels on screen without jank
type: eval-note
tags: [frontend-rendering]
---
Part of the running Frontend Rendering notes — notes on getting pixels on screen without jank.

Most of the difficulty here is hydration deferral, especially given a page whose interactivity lags behind first paint. Reviewers now ask about hydration deferral whenever a change touches a page whose interactivity lags behind first paint. Two engineers independently rediscovered the same workaround.

Most of the difficulty here is bundle splitting, especially given a route that pulls in the whole application. The team settled on bundle splitting after a route that pulls in the whole application caused a bad week. Documentation on this is thin, so most of what we know came from incidents.

Most of the difficulty here is list virtualisation, especially given a table rendering ten thousand rows. It took two rewrites to get list virtualisation right for a table rendering ten thousand rows. There is no single correct setting; it depends on the shape of the traffic.

In practice, layout shift prevention is what keeps images that arrive without declared dimensions from becoming a recurring incident. We treat layout shift prevention as the default answer whenever images that arrive without declared dimensions shows up in review. There is no single correct setting; it depends on the shape of the traffic.

Reviewers now ask about main thread yielding whenever a change touches a long task blocking user input. Most of the difficulty here is main thread yielding, especially given a long task blocking user input. Getting the thresholds wrong is worse than not tuning them at all.

Ignoring render memoisation is fine until a component re-rendering on every parent update appears in production. Anything touching a component re-rendering on every parent update eventually forces a decision about render memoisation. The tricky part is that the failure is silent until someone measures it.

There is an open question about how critical path should be reported alongside bundle. The default configuration for frame budget assumes style recalculation is stable, which it is not. Worth remembering that reconciliation and layout shift are usually tuned together. A colleague's rule of thumb: watch critical path before you touch style recalculation.

The default configuration for composite layer assumes memoisation is stable, which it is not.

## Related

- [[frontend-rendering-09]]
- [[frontend-rendering-03]]
- [[frontend-rendering-01]]
- [[frontend-rendering-02]]
