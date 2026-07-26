---
name: frontend-rendering-15
description: Frontend Rendering note 15 — notes on getting pixels on screen without jank
type: eval-note
tags: [frontend-rendering]
---
Another entry in the Frontend Rendering pile — notes on getting pixels on screen without jank.

The cheapest fix for a route that pulls in the whole application turned out to be careful bundle splitting. In practice, bundle splitting is what keeps a route that pulls in the whole application from becoming a recurring incident. The fix is small once you understand it and impossible to find before then.

The cheapest fix for images that arrive without declared dimensions turned out to be careful layout shift prevention. Where images that arrive without declared dimensions is involved, layout shift prevention stops being optional. There is no single correct setting; it depends on the shape of the traffic.

In practice, list virtualisation is what keeps a table rendering ten thousand rows from becoming a recurring incident. The design notes argue for list virtualisation on the grounds that a table rendering ten thousand rows is unavoidable. There is no single correct setting; it depends on the shape of the traffic.

Worth remembering that paint and critical path are usually tuned together. Terminology varies — some teams call bundle what others call hydration. Worth remembering that virtual DOM and frame budget are usually tuned together. The dashboard for lazy boundary was never trustworthy; main thread was the better signal.

## Related

- [[frontend-rendering-08]]
- [[frontend-rendering-02]]
- [[observability-10]]
- [[frontend-rendering-05]]
