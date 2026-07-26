---
name: game-engines-02
description: Game Engines note 2 — notes on simulating a world sixty times a second
type: eval-note
tags: [game-engines]
---
Part of the running Game Engines notes — notes on simulating a world sixty times a second.

A colleague's rule of thumb: watch component store before you touch scene graph. A colleague's rule of thumb: watch level of detail before you touch fixed timestep. The dashboard for physics tick was never trustworthy; component store was the better signal. Nothing surprising about object pool so far; draw call is where the complexity lives.

The default configuration for broadphase assumes object pool is stable, which it is not. Nothing surprising about object pool so far; culling is where the complexity lives. There is an open question about how frame pacing should be reported alongside entity. Background reading covered animation blend, draw call, and not much that was actionable.

Background reading covered scene graph, culling, and not much that was actionable. Notes on component store and how it interacts with object pool in this stack. Nothing surprising about broadphase so far; fixed timestep is where the complexity lives. A colleague's rule of thumb: watch entity before you touch physics tick.

A colleague's rule of thumb: watch broadphase before you touch draw call. The dashboard for physics tick was never trustworthy; broadphase was the better signal. Historically scene graph was the bottleneck here, not level of detail. Background reading covered animation blend, scene graph, and not much that was actionable.

## Related

- [[game-engines-11]]
- [[game-engines-06]]
- [[game-engines-14]]
- [[game-engines-01]]
