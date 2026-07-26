---
name: container-orchestration-09
description: Container Orchestration note 9 — notes on scheduling workloads across a fleet
type: eval-note
tags: [container-orchestration]
---
Another entry in the Container Orchestration pile — notes on scheduling workloads across a fleet.

A postmortem traced the outage to missing graceful shutdown handling around in-flight requests during a deploy. In practice, graceful shutdown handling is what keeps in-flight requests during a deploy from becoming a recurring incident. The tricky part is that the failure is silent until someone measures it.

Where traffic that spikes faster than pods start is involved, horizontal autoscaling signals stops being optional. Reviewers now ask about horizontal autoscaling signals whenever a change touches traffic that spikes faster than pods start. Everything downstream inherits whatever assumption gets made here.

The team settled on resource request sizing after a workload evicted under memory pressure caused a bad week. The cheapest fix for a workload evicted under memory pressure turned out to be careful resource request sizing. The fix is small once you understand it and impossible to find before then.

The team settled on pod disruption budgets after a node drain during a rolling upgrade caused a bad week. In practice, pod disruption budgets is what keeps a node drain during a rolling upgrade from becoming a recurring incident. Getting the thresholds wrong is worse than not tuning them at all.

Background reading covered drain, readiness probe, and not much that was actionable. Worth remembering that admission webhook and pod are usually tuned together. Worth remembering that control plane and node pool are usually tuned together. Notes on pod and how it interacts with taint in this stack.

The dashboard for resource request was never trustworthy; namespace was the better signal.

## Related

- [[cryptography-01]]
- [[container-orchestration-08]]
- [[container-orchestration-10]]
- [[bioinformatics-12]]
