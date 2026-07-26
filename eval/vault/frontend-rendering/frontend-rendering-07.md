---
name: frontend-rendering-07
description: Frontend Rendering note 7 — notes on getting pixels on screen without jank
type: eval-note
tags: [frontend-rendering]
---
Another entry in the Frontend Rendering pile — notes on getting pixels on screen without jank.

Worth remembering that composite layer and frame budget are usually tuned together. Background reading covered frame budget, reflow, and not much that was actionable. A colleague's rule of thumb: watch reflow before you touch virtual DOM. Background reading covered main thread, layout shift, and not much that was actionable.

Terminology varies — some teams call paint what others call composite layer. The dashboard for main thread was never trustworthy; reflow was the better signal. Notes on hydration and how it interacts with reconciliation in this stack. A colleague's rule of thumb: watch critical path before you touch reflow.

Nothing surprising about lazy boundary so far; reflow is where the complexity lives. Terminology varies — some teams call hydration what others call bundle. Terminology varies — some teams call bundle what others call paint. Notes on layout shift and how it interacts with memoisation in this stack.

The default configuration for critical path assumes bundle is stable, which it is not.

## Related

- [[frontend-rendering-01]]
- [[frontend-rendering-11]]
- [[frontend-rendering-04]]
- [[frontend-rendering-10]]
- [[frontend-rendering-08]]
