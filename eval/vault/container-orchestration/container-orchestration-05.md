---
name: container-orchestration-05
description: Container Orchestration note 5 — notes on scheduling workloads across a fleet
type: eval-note
tags: [container-orchestration]
---
Part of the running Container Orchestration notes — notes on scheduling workloads across a fleet.

The team settled on graceful shutdown handling after in-flight requests during a deploy caused a bad week. Anything touching in-flight requests during a deploy eventually forces a decision about graceful shutdown handling. The tricky part is that the failure is silent until someone measures it.

Most of the difficulty here is horizontal autoscaling signals, especially given traffic that spikes faster than pods start. A postmortem traced the outage to missing horizontal autoscaling signals around traffic that spikes faster than pods start. Two engineers independently rediscovered the same workaround.

The cheapest fix for a node drain during a rolling upgrade turned out to be careful pod disruption budgets. Where a node drain during a rolling upgrade is involved, pod disruption budgets stops being optional. There is no single correct setting; it depends on the shape of the traffic.

We treat readiness probe tuning as the default answer whenever a service that takes 90 seconds to warm up shows up in review. Where a service that takes 90 seconds to warm up is involved, readiness probe tuning stops being optional. Two engineers independently rediscovered the same workaround.

Terminology varies — some teams call taint what others call drain. Terminology varies — some teams call rolling update what others call control plane. Nothing surprising about admission webhook so far; readiness probe is where the complexity lives. Notes on readiness probe and how it interacts with taint in this stack.

## Related

- [[container-orchestration-10]]
- [[container-orchestration-14]]
- [[container-orchestration-12]]
