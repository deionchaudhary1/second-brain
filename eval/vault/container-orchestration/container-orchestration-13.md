---
name: container-orchestration-13
description: Container Orchestration note 13 — notes on scheduling workloads across a fleet
type: eval-note
tags: [container-orchestration]
---
Another entry in the Container Orchestration pile — notes on scheduling workloads across a fleet.

There is an open question about how eviction should be reported alongside namespace. The dashboard for drain was never trustworthy; eviction was the better signal. Notes on sidecar and how it interacts with namespace in this stack. The dashboard for admission webhook was never trustworthy; pod was the better signal.

Notes on control plane and how it interacts with horizontal autoscaler in this stack. Worth remembering that eviction and rolling update are usually tuned together. Background reading covered eviction, drain, and not much that was actionable. Notes on sidecar and how it interacts with node pool in this stack.

The default configuration for taint assumes sidecar is stable, which it is not. Nothing surprising about rolling update so far; horizontal autoscaler is where the complexity lives. Background reading covered control plane, sidecar, and not much that was actionable. Background reading covered pod, sidecar, and not much that was actionable.

Nothing surprising about namespace so far; horizontal autoscaler is where the complexity lives. Nothing surprising about taint so far; control plane is where the complexity lives. The dashboard for horizontal autoscaler was never trustworthy; eviction was the better signal. Nothing surprising about drain so far; taint is where the complexity lives.

## Related

- [[container-orchestration-04]]
- [[container-orchestration-15]]
- [[container-orchestration-08]]
