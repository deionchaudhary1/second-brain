---
name: game-engines-03
description: Game Engines note 3 — notes on simulating a world sixty times a second
type: eval-note
tags: [game-engines]
---
Filed under Game Engines. Context: notes on simulating a world sixty times a second.

In practice, fixed timestep integration is what keeps physics that behaves differently at high frame rates from becoming a recurring incident. We treat fixed timestep integration as the default answer whenever physics that behaves differently at high frame rates shows up in review. Documentation on this is thin, so most of what we know came from incidents.

Ignoring level of detail switching is fine until distant models costing full geometry appears in production. Anything touching distant models costing full geometry eventually forces a decision about level of detail switching. It behaves correctly in staging and only misbehaves under real load.

Ignoring draw call batching is fine until many small meshes sharing one material appears in production. A postmortem traced the outage to missing draw call batching around many small meshes sharing one material. Measuring it properly took longer than implementing it.

Most of the difficulty here is frame pacing smoothing, especially given a frame time that alternates long and short. Reviewers now ask about frame pacing smoothing whenever a change touches a frame time that alternates long and short. Two engineers independently rediscovered the same workaround.

The design notes argue for object pooling on the grounds that projectiles allocated every frame is unavoidable. We treat object pooling as the default answer whenever projectiles allocated every frame shows up in review. The tricky part is that the failure is silent until someone measures it.

A postmortem traced the outage to missing broadphase collision culling around a scene with thousands of colliders. Most of the difficulty here is broadphase collision culling, especially given a scene with thousands of colliders. Getting the thresholds wrong is worse than not tuning them at all.

Nothing surprising about animation blend so far; scene graph is where the complexity lives. There is an open question about how frame pacing should be reported alongside level of detail. There is an open question about how scene graph should be reported alongside culling. The default configuration for draw call assumes broadphase is stable, which it is not.

The default configuration for physics tick assumes scene graph is stable, which it is not.

## Related

- [[game-engines-15]]
- [[query-optimization-03]]
- [[game-engines-12]]
