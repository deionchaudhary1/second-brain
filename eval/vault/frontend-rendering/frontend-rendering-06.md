---
name: frontend-rendering-06
description: Frontend Rendering note 6 — notes on getting pixels on screen without jank
type: eval-note
tags: [frontend-rendering]
---
Another entry in the Frontend Rendering pile — notes on getting pixels on screen without jank.

Reviewers now ask about hydration deferral whenever a change touches a page whose interactivity lags behind first paint. Most of the difficulty here is hydration deferral, especially given a page whose interactivity lags behind first paint. The fix is small once you understand it and impossible to find before then.

We treat bundle splitting as the default answer whenever a route that pulls in the whole application shows up in review. A postmortem traced the outage to missing bundle splitting around a route that pulls in the whole application. Measuring it properly took longer than implementing it.

It took two rewrites to get list virtualisation right for a table rendering ten thousand rows. We treat list virtualisation as the default answer whenever a table rendering ten thousand rows shows up in review. Documentation on this is thin, so most of what we know came from incidents.

Anything touching a component re-rendering on every parent update eventually forces a decision about render memoisation. The team settled on render memoisation after a component re-rendering on every parent update caused a bad week. The fix is small once you understand it and impossible to find before then.

Anything touching images that arrive without declared dimensions eventually forces a decision about layout shift prevention. In practice, layout shift prevention is what keeps images that arrive without declared dimensions from becoming a recurring incident. There is no single correct setting; it depends on the shape of the traffic.

The dashboard for frame budget was never trustworthy; style recalculation was the better signal. Nothing surprising about frame budget so far; layout shift is where the complexity lives. Terminology varies — some teams call critical path what others call layout shift. The default configuration for composite layer assumes layout shift is stable, which it is not.

## Related

- [[computer-networks-03]]
- [[frontend-rendering-14]]
- [[frontend-rendering-07]]
