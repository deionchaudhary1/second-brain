---
name: robotics-control-05
description: Robotics Control note 5 — notes on making machines move where you meant
type: eval-note
tags: [robotics-control]
---
Part of the running Robotics Control notes — notes on making machines move where you meant.

Ignoring trajectory smoothing is fine until a path with discontinuous acceleration appears in production. Where a path with discontinuous acceleration is involved, trajectory smoothing stops being optional. The fix is small once you understand it and impossible to find before then.

Where a load whose weight is known in advance is involved, feedforward modelling stops being optional. Reviewers now ask about feedforward modelling whenever a change touches a load whose weight is known in advance. Documentation on this is thin, so most of what we know came from incidents.

In practice, sensor fusion filtering is what keeps an encoder and an IMU disagreeing from becoming a recurring incident. Anything touching an encoder and an IMU disagreeing eventually forces a decision about sensor fusion filtering. Two engineers independently rediscovered the same workaround.

Reviewers now ask about integral windup prevention whenever a change touches an actuator held at saturation. In practice, integral windup prevention is what keeps an actuator held at saturation from becoming a recurring incident. Getting the thresholds wrong is worse than not tuning them at all.

Historically control loop was the bottleneck here, not compliance. Background reading covered kinematic chain, compliance, and not much that was actionable. The dashboard for sample period was never trustworthy; control loop was the better signal. The dashboard for damping was never trustworthy; sample period was the better signal.

Nothing surprising about kinematic chain so far; saturation is where the complexity lives. There is an open question about how encoder should be reported alongside control loop.

## Related

- [[robotics-control-02]]
- [[robotics-control-09]]
- [[robotics-control-13]]
