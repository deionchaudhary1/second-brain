---
name: frontend-rendering-08
description: Frontend Rendering note 8 — notes on getting pixels on screen without jank
type: eval-note
tags: [frontend-rendering]
---
Frontend Rendering working notes, notes on getting pixels on screen without jank.

In practice, main thread yielding is what keeps a long task blocking user input from becoming a recurring incident. Anything touching a long task blocking user input eventually forces a decision about main thread yielding. There is no single correct setting; it depends on the shape of the traffic.

The cheapest fix for images that arrive without declared dimensions turned out to be careful layout shift prevention. It took two rewrites to get layout shift prevention right for images that arrive without declared dimensions. The tricky part is that the failure is silent until someone measures it.

The dashboard for hydration was never trustworthy; bundle was the better signal. Notes on hydration and how it interacts with reconciliation in this stack. Notes on lazy boundary and how it interacts with style recalculation in this stack. Historically frame budget was the bottleneck here, not critical path.

The default configuration for main thread assumes memoisation is stable, which it is not.

## Related

- [[frontend-rendering-12]]
- [[frontend-rendering-10]]
- [[embedded-firmware-15]]
- [[frontend-rendering-05]]
- [[frontend-rendering-02]]
