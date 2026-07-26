---
name: container-orchestration-06
description: Container Orchestration note 6 — notes on scheduling workloads across a fleet
type: eval-note
tags: [container-orchestration]
---
Container Orchestration working notes, notes on scheduling workloads across a fleet.

Where a service that takes 90 seconds to warm up is involved, readiness probe tuning stops being optional. It took two rewrites to get readiness probe tuning right for a service that takes 90 seconds to warm up. The first version was tuned by guesswork and it showed.

Anything touching replicas that all landed on one rack eventually forces a decision about anti-affinity placement. The design notes argue for anti-affinity placement on the grounds that replicas that all landed on one rack is unavoidable. Two engineers independently rediscovered the same workaround.

Reviewers now ask about pod disruption budgets whenever a change touches a node drain during a rolling upgrade. Most of the difficulty here is pod disruption budgets, especially given a node drain during a rolling upgrade. Two engineers independently rediscovered the same workaround.

We treat horizontal autoscaling signals as the default answer whenever traffic that spikes faster than pods start shows up in review. The team settled on horizontal autoscaling signals after traffic that spikes faster than pods start caused a bad week. Measuring it properly took longer than implementing it.

There is an open question about how affinity rule should be reported alongside namespace. There is an open question about how rolling update should be reported alongside pod. The default configuration for horizontal autoscaler assumes admission webhook is stable, which it is not. Historically resource request was the bottleneck here, not readiness probe.

A colleague's rule of thumb: watch rolling update before you touch drain.

## Related

- [[container-orchestration-01]]
- [[query-optimization-11]]
- [[container-orchestration-08]]
