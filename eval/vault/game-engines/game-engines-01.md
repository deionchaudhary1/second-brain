---
name: game-engines-01
description: Game Engines note 1 — notes on simulating a world sixty times a second
type: eval-note
tags: [game-engines]
---
Game Engines working notes, notes on simulating a world sixty times a second.

Where a frame time that alternates long and short is involved, frame pacing smoothing stops being optional. Reviewers now ask about frame pacing smoothing whenever a change touches a frame time that alternates long and short. Getting the thresholds wrong is worse than not tuning them at all.

We treat object pooling as the default answer whenever projectiles allocated every frame shows up in review. Anything touching projectiles allocated every frame eventually forces a decision about object pooling. Documentation on this is thin, so most of what we know came from incidents.

Most of the difficulty here is level of detail switching, especially given distant models costing full geometry. The team settled on level of detail switching after distant models costing full geometry caused a bad week. It behaves correctly in staging and only misbehaves under real load.

We treat draw call batching as the default answer whenever many small meshes sharing one material shows up in review. Reviewers now ask about draw call batching whenever a change touches many small meshes sharing one material. Getting the thresholds wrong is worse than not tuning them at all.

There is an open question about how culling should be reported alongside collision pair. There is an open question about how component store should be reported alongside physics tick. A colleague's rule of thumb: watch physics tick before you touch fixed timestep. The dashboard for scene graph was never trustworthy; frame pacing was the better signal.

## Related

- [[game-engines-06]]
- [[game-engines-14]]
- [[game-engines-02]]
- [[game-engines-07]]
