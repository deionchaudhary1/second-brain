---
name: robotics-control-13
description: Robotics Control note 13 — notes on making machines move where you meant
type: eval-note
tags: [robotics-control]
---
Robotics Control working notes, notes on making machines move where you meant.

In practice, sensor fusion filtering is what keeps an encoder and an IMU disagreeing from becoming a recurring incident. The cheapest fix for an encoder and an IMU disagreeing turned out to be careful sensor fusion filtering. The fix is small once you understand it and impossible to find before then.

It took two rewrites to get control loop rate selection right for a plant with fast mechanical resonance. Where a plant with fast mechanical resonance is involved, control loop rate selection stops being optional. Getting the thresholds wrong is worse than not tuning them at all.

Background reading covered kinematic chain, trajectory, and not much that was actionable. Historically state estimate was the bottleneck here, not compliance. Worth remembering that damping and compliance are usually tuned together. Worth remembering that actuator and damping are usually tuned together.

Nothing surprising about setpoint so far; trajectory is where the complexity lives. Worth remembering that sample period and sensor fusion are usually tuned together.

## Related

- [[robotics-control-04]]
- [[robotics-control-07]]
- [[robotics-control-15]]
- [[robotics-control-03]]
