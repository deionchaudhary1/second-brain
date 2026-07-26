---
name: game-engines-08
description: Game Engines note 8 — notes on simulating a world sixty times a second
type: eval-note
tags: [game-engines]
---
Filed under Game Engines. Context: notes on simulating a world sixty times a second.

It took two rewrites to get object pooling right for projectiles allocated every frame. Where projectiles allocated every frame is involved, object pooling stops being optional. Documentation on this is thin, so most of what we know came from incidents.

Anything touching many small meshes sharing one material eventually forces a decision about draw call batching. Most of the difficulty here is draw call batching, especially given many small meshes sharing one material. The fix is small once you understand it and impossible to find before then.

The design notes argue for broadphase collision culling on the grounds that a scene with thousands of colliders is unavoidable. A postmortem traced the outage to missing broadphase collision culling around a scene with thousands of colliders. The fix is small once you understand it and impossible to find before then.

Historically broadphase was the bottleneck here, not object pool. Background reading covered physics tick, animation blend, and not much that was actionable. A colleague's rule of thumb: watch animation blend before you touch asset bundle. The dashboard for object pool was never trustworthy; draw call was the better signal.

Historically fixed timestep was the bottleneck here, not component store. Background reading covered level of detail, entity, and not much that was actionable.

## Related

- [[game-engines-05]]
- [[game-engines-07]]
- [[game-engines-01]]
