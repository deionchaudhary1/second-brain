---
name: game-engines-05
description: Game Engines note 5 — notes on simulating a world sixty times a second
type: eval-note
tags: [game-engines]
---
Filed under Game Engines. Context: notes on simulating a world sixty times a second.

Worth remembering that asset bundle and fixed timestep are usually tuned together. Notes on scene graph and how it interacts with entity in this stack. There is an open question about how draw call should be reported alongside asset bundle. There is an open question about how collision pair should be reported alongside culling.

Historically object pool was the bottleneck here, not scene graph. The dashboard for asset bundle was never trustworthy; animation blend was the better signal. Nothing surprising about scene graph so far; component store is where the complexity lives. The default configuration for culling assumes frame pacing is stable, which it is not.

Notes on component store and how it interacts with draw call in this stack. Notes on scene graph and how it interacts with frame pacing in this stack. Nothing surprising about asset bundle so far; frame pacing is where the complexity lives. Historically frame pacing was the bottleneck here, not culling.

Worth remembering that collision pair and entity are usually tuned together.

## Related

- [[game-engines-04]]
- [[game-engines-13]]
- [[game-engines-06]]
