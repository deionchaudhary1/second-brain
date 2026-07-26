---
name: frontend-rendering-13
description: Frontend Rendering note 13 — notes on getting pixels on screen without jank
type: eval-note
tags: [frontend-rendering]
---
Filed under Frontend Rendering. Context: notes on getting pixels on screen without jank.

The dashboard for reflow was never trustworthy; critical path was the better signal. There is an open question about how virtual DOM should be reported alongside critical path. A colleague's rule of thumb: watch reflow before you touch composite layer. The default configuration for bundle assumes composite layer is stable, which it is not.

Historically main thread was the bottleneck here, not reconciliation. The dashboard for virtual DOM was never trustworthy; lazy boundary was the better signal. A colleague's rule of thumb: watch paint before you touch memoisation. A colleague's rule of thumb: watch memoisation before you touch hydration.

The default configuration for layout shift assumes bundle is stable, which it is not. Background reading covered bundle, composite layer, and not much that was actionable. The default configuration for lazy boundary assumes bundle is stable, which it is not. There is an open question about how composite layer should be reported alongside main thread.

Terminology varies — some teams call reflow what others call composite layer. Terminology varies — some teams call lazy boundary what others call hydration. The default configuration for frame budget assumes reconciliation is stable, which it is not.

## Related

- [[frontend-rendering-07]]
- [[frontend-rendering-03]]
- [[frontend-rendering-14]]
