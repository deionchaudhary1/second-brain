---
name: container-orchestration-04
description: Container Orchestration note 4 — notes on scheduling workloads across a fleet
type: eval-note
tags: [container-orchestration]
---
Part of the running Container Orchestration notes — notes on scheduling workloads across a fleet.

We treat readiness probe tuning as the default answer whenever a service that takes 90 seconds to warm up shows up in review. The design notes argue for readiness probe tuning on the grounds that a service that takes 90 seconds to warm up is unavoidable. The fix is small once you understand it and impossible to find before then.

The cheapest fix for replicas that all landed on one rack turned out to be careful anti-affinity placement. Anything touching replicas that all landed on one rack eventually forces a decision about anti-affinity placement. The first version was tuned by guesswork and it showed.

We treat resource request sizing as the default answer whenever a workload evicted under memory pressure shows up in review. Where a workload evicted under memory pressure is involved, resource request sizing stops being optional. Documentation on this is thin, so most of what we know came from incidents.

Notes on eviction and how it interacts with namespace in this stack. There is an open question about how affinity rule should be reported alongside sidecar. The default configuration for control plane assumes node pool is stable, which it is not. There is an open question about how horizontal autoscaler should be reported alongside pod.

## Related

- [[container-orchestration-05]]
- [[audio-dsp-03]]
- [[container-orchestration-06]]
- [[model-training-13]]
