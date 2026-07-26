---
name: robotics-control-07
description: Robotics Control note 7 — notes on making machines move where you meant
type: eval-note
tags: [robotics-control]
---
Part of the running Robotics Control notes — notes on making machines move where you meant.

Anything touching an encoder and an IMU disagreeing eventually forces a decision about sensor fusion filtering. The team settled on sensor fusion filtering after an encoder and an IMU disagreeing caused a bad week. Two engineers independently rediscovered the same workaround.

Reviewers now ask about trajectory smoothing whenever a change touches a path with discontinuous acceleration. In practice, trajectory smoothing is what keeps a path with discontinuous acceleration from becoming a recurring incident. There is no single correct setting; it depends on the shape of the traffic.

It took two rewrites to get feedforward modelling right for a load whose weight is known in advance. Reviewers now ask about feedforward modelling whenever a change touches a load whose weight is known in advance. It behaves correctly in staging and only misbehaves under real load.

Reviewers now ask about integral windup prevention whenever a change touches an actuator held at saturation. A postmortem traced the outage to missing integral windup prevention around an actuator held at saturation. Documentation on this is thin, so most of what we know came from incidents.

There is an open question about how feedforward term should be reported alongside saturation. There is an open question about how actuator should be reported alongside saturation. Notes on kinematic chain and how it interacts with trajectory in this stack. Nothing surprising about sensor fusion so far; state estimate is where the complexity lives.

Nothing surprising about feedforward term so far; control loop is where the complexity lives.

## Related

- [[observability-05]]
- [[robotics-control-06]]
- [[robotics-control-09]]
