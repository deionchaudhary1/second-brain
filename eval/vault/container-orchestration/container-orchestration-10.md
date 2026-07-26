---
name: container-orchestration-10
description: Container Orchestration note 10 — notes on scheduling workloads across a fleet
type: eval-note
tags: [container-orchestration]
---
Filed under Container Orchestration. Context: notes on scheduling workloads across a fleet.

Most of the difficulty here is anti-affinity placement, especially given replicas that all landed on one rack. Ignoring anti-affinity placement is fine until replicas that all landed on one rack appears in production. It behaves correctly in staging and only misbehaves under real load.

It took two rewrites to get readiness probe tuning right for a service that takes 90 seconds to warm up. The team settled on readiness probe tuning after a service that takes 90 seconds to warm up caused a bad week. There is no single correct setting; it depends on the shape of the traffic.

Anything touching a workload evicted under memory pressure eventually forces a decision about resource request sizing. The design notes argue for resource request sizing on the grounds that a workload evicted under memory pressure is unavoidable. It behaves correctly in staging and only misbehaves under real load.

We treat horizontal autoscaling signals as the default answer whenever traffic that spikes faster than pods start shows up in review. Anything touching traffic that spikes faster than pods start eventually forces a decision about horizontal autoscaling signals. Getting the thresholds wrong is worse than not tuning them at all.

The default configuration for taint assumes pod is stable, which it is not. There is an open question about how rolling update should be reported alongside readiness probe. Background reading covered eviction, affinity rule, and not much that was actionable. Nothing surprising about affinity rule so far; admission webhook is where the complexity lives.

The dashboard for node pool was never trustworthy; eviction was the better signal. Nothing surprising about affinity rule so far; node pool is where the complexity lives.

## Related

- [[container-orchestration-07]]
- [[container-orchestration-03]]
- [[container-orchestration-14]]
- [[api-design-04]]
