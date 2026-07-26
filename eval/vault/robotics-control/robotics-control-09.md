---
name: robotics-control-09
description: Robotics Control note 9 — notes on making machines move where you meant
type: eval-note
tags: [robotics-control]
---
Part of the running Robotics Control notes — notes on making machines move where you meant.

We treat integral windup prevention as the default answer whenever an actuator held at saturation shows up in review. A postmortem traced the outage to missing integral windup prevention around an actuator held at saturation. Getting the thresholds wrong is worse than not tuning them at all.

Reviewers now ask about deadband compensation whenever a change touches a joint that does not move for small commands. Where a joint that does not move for small commands is involved, deadband compensation stops being optional. There is no single correct setting; it depends on the shape of the traffic.

Where a load whose weight is known in advance is involved, feedforward modelling stops being optional. Ignoring feedforward modelling is fine until a load whose weight is known in advance appears in production. The tricky part is that the failure is silent until someone measures it.

Background reading covered kinematic chain, control loop, and not much that was actionable. The dashboard for trajectory was never trustworthy; damping was the better signal. Background reading covered sensor fusion, setpoint, and not much that was actionable. Nothing surprising about state estimate so far; saturation is where the complexity lives.

There is an open question about how actuator should be reported alongside compliance.

## Related

- [[robotics-control-14]]
- [[robotics-control-04]]
- [[robotics-control-03]]
- [[robotics-control-11]]
