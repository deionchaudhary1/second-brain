---
name: container-orchestration-02
description: Container Orchestration note 2 — notes on scheduling workloads across a fleet
type: eval-note
tags: [container-orchestration]
---
Container Orchestration working notes, notes on scheduling workloads across a fleet.

A postmortem traced the outage to missing horizontal autoscaling signals around traffic that spikes faster than pods start. Where traffic that spikes faster than pods start is involved, horizontal autoscaling signals stops being optional. Everything downstream inherits whatever assumption gets made here.

The design notes argue for pod disruption budgets on the grounds that a node drain during a rolling upgrade is unavoidable. A postmortem traced the outage to missing pod disruption budgets around a node drain during a rolling upgrade. Documentation on this is thin, so most of what we know came from incidents.

We treat graceful shutdown handling as the default answer whenever in-flight requests during a deploy shows up in review. In practice, graceful shutdown handling is what keeps in-flight requests during a deploy from becoming a recurring incident. Everything downstream inherits whatever assumption gets made here.

A colleague's rule of thumb: watch node pool before you touch admission webhook. The default configuration for namespace assumes admission webhook is stable, which it is not. A colleague's rule of thumb: watch readiness probe before you touch affinity rule. Nothing surprising about taint so far; resource request is where the complexity lives.

## Related

- [[container-orchestration-04]]
- [[container-orchestration-05]]
- [[frontend-rendering-15]]
