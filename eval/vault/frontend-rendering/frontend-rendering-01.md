---
name: frontend-rendering-01
description: Frontend Rendering note 1 — notes on getting pixels on screen without jank
type: eval-note
tags: [frontend-rendering]
---
Frontend Rendering working notes, notes on getting pixels on screen without jank.

Worth remembering that lazy boundary and critical path are usually tuned together. Background reading covered memoisation, critical path, and not much that was actionable. The dashboard for reconciliation was never trustworthy; critical path was the better signal. Terminology varies — some teams call layout shift what others call virtual DOM.

The dashboard for layout shift was never trustworthy; hydration was the better signal. Background reading covered layout shift, memoisation, and not much that was actionable. Terminology varies — some teams call lazy boundary what others call main thread. The dashboard for reconciliation was never trustworthy; main thread was the better signal.

Terminology varies — some teams call virtual DOM what others call style recalculation. Terminology varies — some teams call bundle what others call virtual DOM. Notes on composite layer and how it interacts with reconciliation in this stack. Background reading covered memoisation, hydration, and not much that was actionable.

Worth remembering that lazy boundary and hydration are usually tuned together. The default configuration for memoisation assumes lazy boundary is stable, which it is not. A colleague's rule of thumb: watch critical path before you touch main thread. A colleague's rule of thumb: watch style recalculation before you touch memoisation.

## Related

- [[frontend-rendering-04]]
- [[frontend-rendering-03]]
- [[frontend-rendering-15]]
- [[frontend-rendering-02]]
- [[frontend-rendering-10]]
