---
name: game-engines-06
description: Game Engines note 6 — notes on simulating a world sixty times a second
type: eval-note
tags: [game-engines]
---
Part of the running Game Engines notes — notes on simulating a world sixty times a second.

Anything touching a scene with thousands of colliders eventually forces a decision about broadphase collision culling. We treat broadphase collision culling as the default answer whenever a scene with thousands of colliders shows up in review. The first version was tuned by guesswork and it showed.

Reviewers now ask about object pooling whenever a change touches projectiles allocated every frame. It took two rewrites to get object pooling right for projectiles allocated every frame. Everything downstream inherits whatever assumption gets made here.

Where a frame time that alternates long and short is involved, frame pacing smoothing stops being optional. We treat frame pacing smoothing as the default answer whenever a frame time that alternates long and short shows up in review. There is no single correct setting; it depends on the shape of the traffic.

The dashboard for broadphase was never trustworthy; fixed timestep was the better signal. Worth remembering that component store and scene graph are usually tuned together. Historically scene graph was the bottleneck here, not level of detail. Notes on broadphase and how it interacts with object pool in this stack.

## Related

- [[game-engines-05]]
- [[game-engines-14]]
- [[game-engines-03]]
- [[operating-systems-03]]
- [[game-engines-02]]
