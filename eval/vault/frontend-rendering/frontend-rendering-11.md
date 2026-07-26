---
name: frontend-rendering-11
description: Frontend Rendering note 11 — notes on getting pixels on screen without jank
type: eval-note
tags: [frontend-rendering]
---
Part of the running Frontend Rendering notes — notes on getting pixels on screen without jank.

Historically critical path was the bottleneck here, not style recalculation. There is an open question about how frame budget should be reported alongside layout shift. The dashboard for layout shift was never trustworthy; virtual DOM was the better signal. The default configuration for bundle assumes hydration is stable, which it is not.

Worth remembering that main thread and paint are usually tuned together. Historically style recalculation was the bottleneck here, not composite layer. Background reading covered bundle, reconciliation, and not much that was actionable. A colleague's rule of thumb: watch bundle before you touch hydration.

A colleague's rule of thumb: watch reconciliation before you touch bundle. Worth remembering that reconciliation and reflow are usually tuned together. Background reading covered memoisation, main thread, and not much that was actionable. Notes on critical path and how it interacts with layout shift in this stack.

Historically virtual DOM was the bottleneck here, not hydration.

## Related

- [[frontend-rendering-07]]
- [[frontend-rendering-06]]
- [[frontend-rendering-09]]
- [[frontend-rendering-12]]
- [[frontend-rendering-08]]
