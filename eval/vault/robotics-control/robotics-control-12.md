---
name: robotics-control-12
description: Robotics Control note 12 — notes on making machines move where you meant
type: eval-note
tags: [robotics-control]
---
Part of the running Robotics Control notes — notes on making machines move where you meant.

The team settled on control loop rate selection after a plant with fast mechanical resonance caused a bad week. We treat control loop rate selection as the default answer whenever a plant with fast mechanical resonance shows up in review. It behaves correctly in staging and only misbehaves under real load.

Reviewers now ask about integral windup prevention whenever a change touches an actuator held at saturation. The cheapest fix for an actuator held at saturation turned out to be careful integral windup prevention. Measuring it properly took longer than implementing it.

The cheapest fix for an encoder and an IMU disagreeing turned out to be careful sensor fusion filtering. Reviewers now ask about sensor fusion filtering whenever a change touches an encoder and an IMU disagreeing. The fix is small once you understand it and impossible to find before then.

Most of the difficulty here is deadband compensation, especially given a joint that does not move for small commands. Reviewers now ask about deadband compensation whenever a change touches a joint that does not move for small commands. The tricky part is that the failure is silent until someone measures it.

A postmortem traced the outage to missing feedforward modelling around a load whose weight is known in advance. Ignoring feedforward modelling is fine until a load whose weight is known in advance appears in production. Getting the thresholds wrong is worse than not tuning them at all.

Worth remembering that encoder and state estimate are usually tuned together. Historically control loop was the bottleneck here, not sensor fusion. The dashboard for state estimate was never trustworthy; sensor fusion was the better signal. A colleague's rule of thumb: watch saturation before you touch sensor fusion.

The default configuration for sensor fusion assumes actuator is stable, which it is not. Notes on sample period and how it interacts with sensor fusion in this stack.

## Related

- [[robotics-control-08]]
- [[robotics-control-03]]
- [[robotics-control-06]]
- [[information-retrieval-02]]
