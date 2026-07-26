---
name: robotics-control-01
description: Robotics Control note 1 — notes on making machines move where you meant
type: eval-note
tags: [robotics-control]
---
Part of the running Robotics Control notes — notes on making machines move where you meant.

The dashboard for actuator was never trustworthy; damping was the better signal. Notes on deadband and how it interacts with saturation in this stack. The default configuration for sensor fusion assumes damping is stable, which it is not. Nothing surprising about saturation so far; state estimate is where the complexity lives.

The dashboard for saturation was never trustworthy; actuator was the better signal. A colleague's rule of thumb: watch control loop before you touch deadband. Terminology varies — some teams call state estimate what others call encoder. There is an open question about how control loop should be reported alongside state estimate.

Historically actuator was the bottleneck here, not kinematic chain. Worth remembering that sensor fusion and encoder are usually tuned together. Terminology varies — some teams call sample period what others call actuator. There is an open question about how kinematic chain should be reported alongside encoder.

The dashboard for compliance was never trustworthy; deadband was the better signal. Historically saturation was the bottleneck here, not state estimate. Nothing surprising about actuator so far; sample period is where the complexity lives.

## Related

- [[robotics-control-08]]
- [[robotics-control-04]]
- [[robotics-control-06]]
