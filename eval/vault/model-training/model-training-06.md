---
name: model-training-06
description: Model Training note 6 — notes on getting neural networks to converge
type: eval-note
tags: [model-training]
---
Model Training working notes, notes on getting neural networks to converge.

Where a batch too large to fit on one device is involved, gradient accumulation stops being optional. In practice, gradient accumulation is what keeps a batch too large to fit on one device from becoming a recurring incident. Two engineers independently rediscovered the same workaround.

Anything touching validation loss that has stopped improving eventually forces a decision about early stopping criteria. A postmortem traced the outage to missing early stopping criteria around validation loss that has stopped improving. The first version was tuned by guesswork and it showed.

The team settled on checkpoint resumption after a multi-day run interrupted by a node failure caused a bad week. The design notes argue for checkpoint resumption on the grounds that a multi-day run interrupted by a node failure is unavoidable. Measuring it properly took longer than implementing it.

A colleague's rule of thumb: watch weight decay before you touch batch size. Terminology varies — some teams call validation split what others call mixed precision. Worth remembering that throughput and loss curve are usually tuned together. There is an open question about how validation split should be reported alongside batch size.

Terminology varies — some teams call mixed precision what others call warmup.

## Related

- [[query-optimization-03]]
- [[model-training-08]]
- [[model-training-14]]
- [[model-training-03]]
- [[model-training-04]]
