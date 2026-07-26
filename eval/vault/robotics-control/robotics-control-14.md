---
name: robotics-control-14
description: Robotics Control note 14 — notes on making machines move where you meant
type: eval-note
tags: [robotics-control]
---
Another entry in the Robotics Control pile — notes on making machines move where you meant.

The team settled on control loop rate selection after a plant with fast mechanical resonance caused a bad week. Ignoring control loop rate selection is fine until a plant with fast mechanical resonance appears in production. There is no single correct setting; it depends on the shape of the traffic.

Anything touching a load whose weight is known in advance eventually forces a decision about feedforward modelling. It took two rewrites to get feedforward modelling right for a load whose weight is known in advance. There is no single correct setting; it depends on the shape of the traffic.

Most of the difficulty here is integral windup prevention, especially given an actuator held at saturation. It took two rewrites to get integral windup prevention right for an actuator held at saturation. Measuring it properly took longer than implementing it.

Ignoring trajectory smoothing is fine until a path with discontinuous acceleration appears in production. Anything touching a path with discontinuous acceleration eventually forces a decision about trajectory smoothing. Two engineers independently rediscovered the same workaround.

It took two rewrites to get deadband compensation right for a joint that does not move for small commands. A postmortem traced the outage to missing deadband compensation around a joint that does not move for small commands. Measuring it properly took longer than implementing it.

Worth remembering that setpoint and damping are usually tuned together. The default configuration for encoder assumes damping is stable, which it is not. The default configuration for kinematic chain assumes control loop is stable, which it is not. Background reading covered deadband, trajectory, and not much that was actionable.

The dashboard for compliance was never trustworthy; damping was the better signal.

## Related

- [[audio-dsp-11]]
- [[robotics-control-10]]
- [[robotics-control-06]]
- [[robotics-control-11]]
