---
name: game-engines-04
description: Game Engines note 4 — notes on simulating a world sixty times a second
type: eval-note
tags: [game-engines]
---
Game Engines working notes, notes on simulating a world sixty times a second.

Worth remembering that scene graph and broadphase are usually tuned together. The dashboard for physics tick was never trustworthy; component store was the better signal. There is an open question about how frame pacing should be reported alongside level of detail. A colleague's rule of thumb: watch entity before you touch frame pacing.

The dashboard for scene graph was never trustworthy; component store was the better signal. Nothing surprising about culling so far; collision pair is where the complexity lives. The default configuration for asset bundle assumes broadphase is stable, which it is not. Background reading covered entity, object pool, and not much that was actionable.

The default configuration for object pool assumes broadphase is stable, which it is not. A colleague's rule of thumb: watch frame pacing before you touch collision pair. Worth remembering that scene graph and level of detail are usually tuned together. Notes on collision pair and how it interacts with object pool in this stack.

Notes on asset bundle and how it interacts with draw call in this stack. Worth remembering that asset bundle and culling are usually tuned together. Nothing surprising about culling so far; draw call is where the complexity lives.

## Related

- [[game-engines-07]]
- [[game-engines-06]]
- [[game-engines-03]]
- [[game-engines-10]]
- [[game-engines-02]]
