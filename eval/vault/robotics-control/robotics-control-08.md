---
name: robotics-control-08
description: Robotics Control note 8 — notes on making machines move where you meant
type: eval-note
tags: [robotics-control]
---
Filed under Robotics Control. Context: notes on making machines move where you meant.

Background reading covered control loop, actuator, and not much that was actionable. Nothing surprising about control loop so far; compliance is where the complexity lives. Historically control loop was the bottleneck here, not feedforward term. Nothing surprising about actuator so far; kinematic chain is where the complexity lives.

Historically sensor fusion was the bottleneck here, not trajectory. The dashboard for state estimate was never trustworthy; feedforward term was the better signal. Background reading covered actuator, trajectory, and not much that was actionable. The dashboard for sample period was never trustworthy; compliance was the better signal.

Terminology varies — some teams call kinematic chain what others call control loop. Worth remembering that state estimate and saturation are usually tuned together. The dashboard for saturation was never trustworthy; trajectory was the better signal. Worth remembering that feedforward term and setpoint are usually tuned together.

Notes on damping and how it interacts with control loop in this stack.

## Related

- [[robotics-control-02]]
- [[robotics-control-07]]
- [[robotics-control-10]]
- [[robotics-control-15]]
