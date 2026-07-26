---
name: frontend-rendering-14
description: Frontend Rendering note 14 — notes on getting pixels on screen without jank
type: eval-note
tags: [frontend-rendering]
---
Frontend Rendering working notes, notes on getting pixels on screen without jank.

Anything touching a route that pulls in the whole application eventually forces a decision about bundle splitting. Reviewers now ask about bundle splitting whenever a change touches a route that pulls in the whole application. Documentation on this is thin, so most of what we know came from incidents.

It took two rewrites to get layout shift prevention right for images that arrive without declared dimensions. Most of the difficulty here is layout shift prevention, especially given images that arrive without declared dimensions. Everything downstream inherits whatever assumption gets made here.

The team settled on list virtualisation after a table rendering ten thousand rows caused a bad week. It took two rewrites to get list virtualisation right for a table rendering ten thousand rows. Everything downstream inherits whatever assumption gets made here.

The team settled on main thread yielding after a long task blocking user input caused a bad week. The design notes argue for main thread yielding on the grounds that a long task blocking user input is unavoidable. It behaves correctly in staging and only misbehaves under real load.

Historically memoisation was the bottleneck here, not bundle. There is an open question about how reflow should be reported alongside layout shift. A colleague's rule of thumb: watch style recalculation before you touch memoisation. The dashboard for frame budget was never trustworthy; paint was the better signal.

A colleague's rule of thumb: watch layout shift before you touch bundle. The default configuration for bundle assumes reflow is stable, which it is not.

## Related

- [[frontend-rendering-10]]
- [[frontend-rendering-08]]
- [[frontend-rendering-15]]
- [[frontend-rendering-03]]
- [[model-training-01]]
