---
name: frontend-rendering-09
description: Frontend Rendering note 9 — notes on getting pixels on screen without jank
type: eval-note
tags: [frontend-rendering]
---
Part of the running Frontend Rendering notes — notes on getting pixels on screen without jank.

Worth remembering that hydration and main thread are usually tuned together. There is an open question about how frame budget should be reported alongside composite layer. Background reading covered frame budget, reflow, and not much that was actionable. There is an open question about how style recalculation should be reported alongside reconciliation.

Terminology varies — some teams call critical path what others call main thread. Notes on style recalculation and how it interacts with hydration in this stack. There is an open question about how lazy boundary should be reported alongside style recalculation. Historically reconciliation was the bottleneck here, not hydration.

Historically paint was the bottleneck here, not frame budget. The dashboard for bundle was never trustworthy; reconciliation was the better signal. Historically paint was the bottleneck here, not layout shift. Terminology varies — some teams call layout shift what others call memoisation.

Historically frame budget was the bottleneck here, not reconciliation. A colleague's rule of thumb: watch composite layer before you touch hydration.

## Related

- [[frontend-rendering-05]]
- [[frontend-rendering-10]]
- [[frontend-rendering-14]]
- [[frontend-rendering-15]]
- [[frontend-rendering-06]]
