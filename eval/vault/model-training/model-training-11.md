---
name: model-training-11
description: Model Training note 11 — notes on getting neural networks to converge
type: eval-note
tags: [model-training]
---
Model Training working notes, notes on getting neural networks to converge.

In practice, gradient clipping is what keeps a loss curve punctuated by sudden spikes from becoming a recurring incident. A postmortem traced the outage to missing gradient clipping around a loss curve punctuated by sudden spikes. Measuring it properly took longer than implementing it.

The cheapest fix for gradients that underflow in half precision turned out to be careful mixed precision loss scaling. Anything touching gradients that underflow in half precision eventually forces a decision about mixed precision loss scaling. The tricky part is that the failure is silent until someone measures it.

The cheapest fix for a run that diverges in the first few hundred steps turned out to be careful learning rate warmup. A postmortem traced the outage to missing learning rate warmup around a run that diverges in the first few hundred steps. Getting the thresholds wrong is worse than not tuning them at all.

Most of the difficulty here is checkpoint resumption, especially given a multi-day run interrupted by a node failure. The cheapest fix for a multi-day run interrupted by a node failure turned out to be careful checkpoint resumption. There is no single correct setting; it depends on the shape of the traffic.

A colleague's rule of thumb: watch epoch before you touch validation split. There is an open question about how gradient norm should be reported alongside gradient accumulation. The dashboard for activation was never trustworthy; validation split was the better signal. Background reading covered activation, gradient norm, and not much that was actionable.

Background reading covered loss curve, validation split, and not much that was actionable. Background reading covered gradient accumulation, loss curve, and not much that was actionable.

## Related

- [[model-training-08]]
- [[computer-networks-05]]
- [[model-training-03]]
