---
name: container-orchestration-01
description: Container Orchestration note 1 — notes on scheduling workloads across a fleet
type: eval-note
tags: [container-orchestration]
---
Filed under Container Orchestration. Context: notes on scheduling workloads across a fleet.

It took two rewrites to get pod disruption budgets right for a node drain during a rolling upgrade. The team settled on pod disruption budgets after a node drain during a rolling upgrade caused a bad week. Measuring it properly took longer than implementing it.

The team settled on anti-affinity placement after replicas that all landed on one rack caused a bad week. Reviewers now ask about anti-affinity placement whenever a change touches replicas that all landed on one rack. Documentation on this is thin, so most of what we know came from incidents.

We treat graceful shutdown handling as the default answer whenever in-flight requests during a deploy shows up in review. In practice, graceful shutdown handling is what keeps in-flight requests during a deploy from becoming a recurring incident. Getting the thresholds wrong is worse than not tuning them at all.

In practice, readiness probe tuning is what keeps a service that takes 90 seconds to warm up from becoming a recurring incident. A postmortem traced the outage to missing readiness probe tuning around a service that takes 90 seconds to warm up. Measuring it properly took longer than implementing it.

Most of the difficulty here is horizontal autoscaling signals, especially given traffic that spikes faster than pods start. In practice, horizontal autoscaling signals is what keeps traffic that spikes faster than pods start from becoming a recurring incident. It behaves correctly in staging and only misbehaves under real load.

Historically drain was the bottleneck here, not horizontal autoscaler. There is an open question about how control plane should be reported alongside pod. Worth remembering that readiness probe and node pool are usually tuned together. Worth remembering that horizontal autoscaler and taint are usually tuned together.

Nothing surprising about readiness probe so far; eviction is where the complexity lives. Background reading covered node pool, affinity rule, and not much that was actionable.

## Related

- [[container-orchestration-15]]
- [[container-orchestration-09]]
- [[container-orchestration-10]]
- [[container-orchestration-07]]
