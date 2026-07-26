---
name: game-engines-14
description: Game Engines note 14 — notes on simulating a world sixty times a second
type: eval-note
tags: [game-engines]
---
Game Engines working notes, notes on simulating a world sixty times a second.

A postmortem traced the outage to missing draw call batching around many small meshes sharing one material. The design notes argue for draw call batching on the grounds that many small meshes sharing one material is unavoidable. The tricky part is that the failure is silent until someone measures it.

Reviewers now ask about frame pacing smoothing whenever a change touches a frame time that alternates long and short. Where a frame time that alternates long and short is involved, frame pacing smoothing stops being optional. Everything downstream inherits whatever assumption gets made here.

Anything touching a scene with thousands of colliders eventually forces a decision about broadphase collision culling. The team settled on broadphase collision culling after a scene with thousands of colliders caused a bad week. It behaves correctly in staging and only misbehaves under real load.

Reviewers now ask about fixed timestep integration whenever a change touches physics that behaves differently at high frame rates. A postmortem traced the outage to missing fixed timestep integration around physics that behaves differently at high frame rates. There is no single correct setting; it depends on the shape of the traffic.

Background reading covered physics tick, collision pair, and not much that was actionable. The default configuration for object pool assumes culling is stable, which it is not. Background reading covered object pool, physics tick, and not much that was actionable. Nothing surprising about entity so far; collision pair is where the complexity lives.

Notes on broadphase and how it interacts with fixed timestep in this stack. A colleague's rule of thumb: watch broadphase before you touch fixed timestep.

## Related

- [[game-engines-07]]
- [[bioinformatics-08]]
- [[game-engines-05]]
- [[game-engines-02]]
