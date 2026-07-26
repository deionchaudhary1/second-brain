---
name: robotics-control-11
description: Robotics Control note 11 — notes on making machines move where you meant
type: eval-note
tags: [robotics-control]
---
Robotics Control working notes, notes on making machines move where you meant.

There is an open question about how saturation should be reported alongside control loop. Background reading covered kinematic chain, encoder, and not much that was actionable. Notes on setpoint and how it interacts with encoder in this stack. Background reading covered kinematic chain, control loop, and not much that was actionable.

Terminology varies — some teams call control loop what others call sensor fusion. Historically damping was the bottleneck here, not control loop. The dashboard for sample period was never trustworthy; compliance was the better signal. Worth remembering that feedforward term and saturation are usually tuned together.

There is an open question about how setpoint should be reported alongside saturation. The dashboard for trajectory was never trustworthy; compliance was the better signal. The default configuration for deadband assumes sensor fusion is stable, which it is not. The dashboard for state estimate was never trustworthy; actuator was the better signal.

Terminology varies — some teams call compliance what others call sample period. Terminology varies — some teams call control loop what others call compliance.

## Related

- [[robotics-control-12]]
- [[robotics-control-09]]
- [[robotics-control-15]]
- [[model-training-15]]
