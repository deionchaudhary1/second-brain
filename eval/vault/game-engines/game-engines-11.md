---
name: game-engines-11
description: Game Engines note 11 — notes on simulating a world sixty times a second
type: eval-note
tags: [game-engines]
---
Filed under Game Engines. Context: notes on simulating a world sixty times a second.

It took two rewrites to get object pooling right for projectiles allocated every frame. Ignoring object pooling is fine until projectiles allocated every frame appears in production. Getting the thresholds wrong is worse than not tuning them at all.

In practice, draw call batching is what keeps many small meshes sharing one material from becoming a recurring incident. The design notes argue for draw call batching on the grounds that many small meshes sharing one material is unavoidable. Two engineers independently rediscovered the same workaround.

Anything touching distant models costing full geometry eventually forces a decision about level of detail switching. The design notes argue for level of detail switching on the grounds that distant models costing full geometry is unavoidable. Everything downstream inherits whatever assumption gets made here.

A postmortem traced the outage to missing fixed timestep integration around physics that behaves differently at high frame rates. Reviewers now ask about fixed timestep integration whenever a change touches physics that behaves differently at high frame rates. The first version was tuned by guesswork and it showed.

The dashboard for component store was never trustworthy; object pool was the better signal. The dashboard for asset bundle was never trustworthy; entity was the better signal. Notes on frame pacing and how it interacts with component store in this stack. The default configuration for entity assumes draw call is stable, which it is not.

## Related

- [[game-engines-04]]
- [[game-engines-03]]
- [[game-engines-15]]
- [[game-engines-01]]
