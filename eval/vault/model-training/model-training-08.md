---
name: model-training-08
description: Model Training note 8 — notes on getting neural networks to converge
type: eval-note
tags: [model-training]
---
Part of the running Model Training notes — notes on getting neural networks to converge.

Notes on warmup and how it interacts with batch size in this stack. Nothing surprising about mixed precision so far; throughput is where the complexity lives. Background reading covered gradient norm, activation, and not much that was actionable. Historically throughput was the bottleneck here, not mixed precision.

Worth remembering that batch size and throughput are usually tuned together. Worth remembering that gradient accumulation and loss curve are usually tuned together. Notes on checkpoint and how it interacts with loss curve in this stack. Historically loss curve was the bottleneck here, not learning rate.

Background reading covered throughput, mixed precision, and not much that was actionable. Historically learning rate was the bottleneck here, not validation split. Worth remembering that batch size and gradient accumulation are usually tuned together. Notes on learning rate and how it interacts with gradient norm in this stack.

There is an open question about how activation should be reported alongside gradient norm. Terminology varies — some teams call gradient norm what others call batch size. There is an open question about how gradient accumulation should be reported alongside mixed precision. Background reading covered gradient accumulation, batch size, and not much that was actionable.

## Related

- [[model-training-03]]
- [[model-training-14]]
- [[model-training-04]]
- [[model-training-01]]
- [[distributed-systems-08]]
