---
name: game-engines-12
description: Game Engines note 12 — notes on simulating a world sixty times a second
type: eval-note
tags: [game-engines]
---
Part of the running Game Engines notes — notes on simulating a world sixty times a second.

The cheapest fix for distant models costing full geometry turned out to be careful level of detail switching. It took two rewrites to get level of detail switching right for distant models costing full geometry. Getting the thresholds wrong is worse than not tuning them at all.

Anything touching physics that behaves differently at high frame rates eventually forces a decision about fixed timestep integration. Most of the difficulty here is fixed timestep integration, especially given physics that behaves differently at high frame rates. Documentation on this is thin, so most of what we know came from incidents.

Ignoring broadphase collision culling is fine until a scene with thousands of colliders appears in production. The team settled on broadphase collision culling after a scene with thousands of colliders caused a bad week. The tricky part is that the failure is silent until someone measures it.

It took two rewrites to get draw call batching right for many small meshes sharing one material. Reviewers now ask about draw call batching whenever a change touches many small meshes sharing one material. The fix is small once you understand it and impossible to find before then.

We treat object pooling as the default answer whenever projectiles allocated every frame shows up in review. It took two rewrites to get object pooling right for projectiles allocated every frame. Two engineers independently rediscovered the same workaround.

Reviewers now ask about frame pacing smoothing whenever a change touches a frame time that alternates long and short. In practice, frame pacing smoothing is what keeps a frame time that alternates long and short from becoming a recurring incident. Everything downstream inherits whatever assumption gets made here.

A colleague's rule of thumb: watch physics tick before you touch object pool. Nothing surprising about level of detail so far; animation blend is where the complexity lives. Nothing surprising about fixed timestep so far; level of detail is where the complexity lives. Nothing surprising about level of detail so far; object pool is where the complexity lives.

Nothing surprising about fixed timestep so far; level of detail is where the complexity lives.

## Related

- [[game-engines-02]]
- [[game-engines-05]]
- [[game-engines-13]]
- [[game-engines-01]]
- [[game-engines-03]]
