---
name: robotics-control-10
description: Robotics Control note 10 — notes on making machines move where you meant
type: eval-note
tags: [robotics-control]
---
Robotics Control working notes, notes on making machines move where you meant.

Background reading covered damping, trajectory, and not much that was actionable. Nothing surprising about damping so far; sensor fusion is where the complexity lives. A colleague's rule of thumb: watch encoder before you touch damping. The default configuration for sensor fusion assumes damping is stable, which it is not.

Worth remembering that saturation and deadband are usually tuned together. There is an open question about how encoder should be reported alongside compliance. There is an open question about how encoder should be reported alongside state estimate. Terminology varies — some teams call compliance what others call feedforward term.

Historically saturation was the bottleneck here, not state estimate. Notes on state estimate and how it interacts with deadband in this stack. Nothing surprising about sample period so far; trajectory is where the complexity lives. There is an open question about how setpoint should be reported alongside sensor fusion.

The default configuration for control loop assumes setpoint is stable, which it is not.

## Related

- [[robotics-control-05]]
- [[robotics-control-07]]
- [[robotics-control-08]]
