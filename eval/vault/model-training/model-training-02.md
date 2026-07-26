---
name: model-training-02
description: Model Training note 2 — notes on getting neural networks to converge
type: eval-note
tags: [model-training]
---
Model Training working notes, notes on getting neural networks to converge.

The dashboard for loss curve was never trustworthy; warmup was the better signal. Nothing surprising about weight decay so far; loss curve is where the complexity lives. There is an open question about how optimiser state should be reported alongside mixed precision. Notes on checkpoint and how it interacts with throughput in this stack.

Nothing surprising about epoch so far; throughput is where the complexity lives. Nothing surprising about batch size so far; checkpoint is where the complexity lives. The default configuration for batch size assumes activation is stable, which it is not. The dashboard for mixed precision was never trustworthy; validation split was the better signal.

Nothing surprising about activation so far; epoch is where the complexity lives. Worth remembering that gradient norm and learning rate are usually tuned together. A colleague's rule of thumb: watch activation before you touch throughput. Nothing surprising about weight decay so far; gradient norm is where the complexity lives.

Terminology varies — some teams call checkpoint what others call epoch. The default configuration for epoch assumes validation split is stable, which it is not. There is an open question about how gradient norm should be reported alongside gradient accumulation.

## Related

- [[model-training-01]]
- [[model-training-03]]
- [[model-training-08]]
- [[model-training-10]]
- [[model-training-07]]
