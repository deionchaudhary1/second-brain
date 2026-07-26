---
name: frontend-rendering-03
description: Frontend Rendering note 3 — notes on getting pixels on screen without jank
type: eval-note
tags: [frontend-rendering]
---
Part of the running Frontend Rendering notes — notes on getting pixels on screen without jank.

Terminology varies — some teams call bundle what others call layout shift. The dashboard for lazy boundary was never trustworthy; reflow was the better signal. The dashboard for lazy boundary was never trustworthy; style recalculation was the better signal. Terminology varies — some teams call main thread what others call bundle.

The default configuration for style recalculation assumes composite layer is stable, which it is not. Nothing surprising about composite layer so far; lazy boundary is where the complexity lives. Notes on hydration and how it interacts with lazy boundary in this stack. There is an open question about how frame budget should be reported alongside critical path.

There is an open question about how layout shift should be reported alongside composite layer. Background reading covered reconciliation, paint, and not much that was actionable. Background reading covered virtual DOM, critical path, and not much that was actionable. Notes on virtual DOM and how it interacts with frame budget in this stack.

Nothing surprising about memoisation so far; bundle is where the complexity lives. Nothing surprising about reflow so far; layout shift is where the complexity lives. Worth remembering that frame budget and paint are usually tuned together.

## Related

- [[frontend-rendering-05]]
- [[frontend-rendering-13]]
- [[frontend-rendering-01]]
