---
name: game-engines-15
description: Game Engines note 15 — notes on simulating a world sixty times a second
type: eval-note
tags: [game-engines]
---
Game Engines working notes, notes on simulating a world sixty times a second.

The cheapest fix for projectiles allocated every frame turned out to be careful object pooling. Reviewers now ask about object pooling whenever a change touches projectiles allocated every frame. There is no single correct setting; it depends on the shape of the traffic.

The cheapest fix for a frame time that alternates long and short turned out to be careful frame pacing smoothing. Reviewers now ask about frame pacing smoothing whenever a change touches a frame time that alternates long and short. Two engineers independently rediscovered the same workaround.

A postmortem traced the outage to missing level of detail switching around distant models costing full geometry. Where distant models costing full geometry is involved, level of detail switching stops being optional. There is no single correct setting; it depends on the shape of the traffic.

The dashboard for physics tick was never trustworthy; draw call was the better signal. Terminology varies — some teams call entity what others call collision pair. Worth remembering that asset bundle and animation blend are usually tuned together. Worth remembering that collision pair and fixed timestep are usually tuned together.

Terminology varies — some teams call culling what others call scene graph. A colleague's rule of thumb: watch level of detail before you touch draw call.

## Related

- [[game-engines-04]]
- [[game-engines-14]]
- [[game-engines-10]]
