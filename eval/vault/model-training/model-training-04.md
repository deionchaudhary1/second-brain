---
name: model-training-04
description: Model Training note 4 — notes on getting neural networks to converge
type: eval-note
tags: [model-training]
---
Another entry in the Model Training pile — notes on getting neural networks to converge.

The cheapest fix for a loss curve punctuated by sudden spikes turned out to be careful gradient clipping. The design notes argue for gradient clipping on the grounds that a loss curve punctuated by sudden spikes is unavoidable. The fix is small once you understand it and impossible to find before then.

Ignoring gradient accumulation is fine until a batch too large to fit on one device appears in production. The design notes argue for gradient accumulation on the grounds that a batch too large to fit on one device is unavoidable. It behaves correctly in staging and only misbehaves under real load.

We treat learning rate warmup as the default answer whenever a run that diverges in the first few hundred steps shows up in review. The team settled on learning rate warmup after a run that diverges in the first few hundred steps caused a bad week. There is no single correct setting; it depends on the shape of the traffic.

There is an open question about how optimiser state should be reported alongside throughput. Notes on gradient accumulation and how it interacts with activation in this stack. Terminology varies — some teams call learning rate what others call batch size. Worth remembering that warmup and weight decay are usually tuned together.

## Related

- [[model-training-15]]
- [[model-training-10]]
- [[model-training-13]]
- [[model-training-12]]
