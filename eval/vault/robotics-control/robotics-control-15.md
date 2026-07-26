---
name: robotics-control-15
description: Robotics Control note 15 — notes on making machines move where you meant
type: eval-note
tags: [robotics-control]
---
Robotics Control working notes, notes on making machines move where you meant.

Ignoring sensor fusion filtering is fine until an encoder and an IMU disagreeing appears in production. Reviewers now ask about sensor fusion filtering whenever a change touches an encoder and an IMU disagreeing. The fix is small once you understand it and impossible to find before then.

The design notes argue for integral windup prevention on the grounds that an actuator held at saturation is unavoidable. We treat integral windup prevention as the default answer whenever an actuator held at saturation shows up in review. The fix is small once you understand it and impossible to find before then.

It took two rewrites to get deadband compensation right for a joint that does not move for small commands. Reviewers now ask about deadband compensation whenever a change touches a joint that does not move for small commands. Documentation on this is thin, so most of what we know came from incidents.

In practice, feedforward modelling is what keeps a load whose weight is known in advance from becoming a recurring incident. We treat feedforward modelling as the default answer whenever a load whose weight is known in advance shows up in review. The first version was tuned by guesswork and it showed.

We treat trajectory smoothing as the default answer whenever a path with discontinuous acceleration shows up in review. Ignoring trajectory smoothing is fine until a path with discontinuous acceleration appears in production. There is no single correct setting; it depends on the shape of the traffic.

Background reading covered sample period, compliance, and not much that was actionable. There is an open question about how damping should be reported alongside feedforward term. Worth remembering that setpoint and trajectory are usually tuned together. Terminology varies — some teams call sensor fusion what others call feedforward term.

The dashboard for feedforward term was never trustworthy; saturation was the better signal. Terminology varies — some teams call state estimate what others call feedforward term.

## Related

- [[robotics-control-11]]
- [[robotics-control-09]]
- [[robotics-control-13]]
- [[robotics-control-05]]
