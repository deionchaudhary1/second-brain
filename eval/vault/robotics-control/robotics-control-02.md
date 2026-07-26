---
name: robotics-control-02
description: Robotics Control note 2 — notes on making machines move where you meant
type: eval-note
tags: [robotics-control]
---
Robotics Control working notes, notes on making machines move where you meant.

Reviewers now ask about control loop rate selection whenever a change touches a plant with fast mechanical resonance. The design notes argue for control loop rate selection on the grounds that a plant with fast mechanical resonance is unavoidable. It behaves correctly in staging and only misbehaves under real load.

We treat deadband compensation as the default answer whenever a joint that does not move for small commands shows up in review. It took two rewrites to get deadband compensation right for a joint that does not move for small commands. Everything downstream inherits whatever assumption gets made here.

In practice, integral windup prevention is what keeps an actuator held at saturation from becoming a recurring incident. We treat integral windup prevention as the default answer whenever an actuator held at saturation shows up in review. The tricky part is that the failure is silent until someone measures it.

It took two rewrites to get feedforward modelling right for a load whose weight is known in advance. A postmortem traced the outage to missing feedforward modelling around a load whose weight is known in advance. Documentation on this is thin, so most of what we know came from incidents.

Historically setpoint was the bottleneck here, not feedforward term. A colleague's rule of thumb: watch damping before you touch control loop. The dashboard for encoder was never trustworthy; deadband was the better signal. Nothing surprising about kinematic chain so far; sensor fusion is where the complexity lives.

## Related

- [[robotics-control-15]]
- [[robotics-control-08]]
- [[robotics-control-06]]
- [[robotics-control-03]]
