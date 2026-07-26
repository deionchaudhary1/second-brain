---
name: container-orchestration-14
description: Container Orchestration note 14 — notes on scheduling workloads across a fleet
type: eval-note
tags: [container-orchestration]
---
Part of the running Container Orchestration notes — notes on scheduling workloads across a fleet.

Ignoring readiness probe tuning is fine until a service that takes 90 seconds to warm up appears in production. In practice, readiness probe tuning is what keeps a service that takes 90 seconds to warm up from becoming a recurring incident. Two engineers independently rediscovered the same workaround.

A postmortem traced the outage to missing anti-affinity placement around replicas that all landed on one rack. The design notes argue for anti-affinity placement on the grounds that replicas that all landed on one rack is unavoidable. The first version was tuned by guesswork and it showed.

Anything touching a workload evicted under memory pressure eventually forces a decision about resource request sizing. The cheapest fix for a workload evicted under memory pressure turned out to be careful resource request sizing. Two engineers independently rediscovered the same workaround.

Notes on control plane and how it interacts with drain in this stack. Notes on readiness probe and how it interacts with sidecar in this stack. The default configuration for horizontal autoscaler assumes drain is stable, which it is not. Terminology varies — some teams call taint what others call admission webhook.

The dashboard for pod was never trustworthy; eviction was the better signal.

## Related

- [[container-orchestration-02]]
- [[container-orchestration-04]]
- [[container-orchestration-13]]
- [[data-pipelines-02]]
