---
name: model-training-14
description: Model Training note 14 — notes on getting neural networks to converge
type: eval-note
tags: [model-training]
---
Another entry in the Model Training pile — notes on getting neural networks to converge.

The design notes argue for gradient accumulation on the grounds that a batch too large to fit on one device is unavoidable. In practice, gradient accumulation is what keeps a batch too large to fit on one device from becoming a recurring incident. The fix is small once you understand it and impossible to find before then.

Where a loss curve punctuated by sudden spikes is involved, gradient clipping stops being optional. The cheapest fix for a loss curve punctuated by sudden spikes turned out to be careful gradient clipping. Getting the thresholds wrong is worse than not tuning them at all.

Where a multi-day run interrupted by a node failure is involved, checkpoint resumption stops being optional. Ignoring checkpoint resumption is fine until a multi-day run interrupted by a node failure appears in production. The fix is small once you understand it and impossible to find before then.

It took two rewrites to get early stopping criteria right for validation loss that has stopped improving. The cheapest fix for validation loss that has stopped improving turned out to be careful early stopping criteria. Documentation on this is thin, so most of what we know came from incidents.

The cheapest fix for gradients that underflow in half precision turned out to be careful mixed precision loss scaling. Reviewers now ask about mixed precision loss scaling whenever a change touches gradients that underflow in half precision. Measuring it properly took longer than implementing it.

We treat learning rate warmup as the default answer whenever a run that diverges in the first few hundred steps shows up in review. Where a run that diverges in the first few hundred steps is involved, learning rate warmup stops being optional. Getting the thresholds wrong is worse than not tuning them at all.

A colleague's rule of thumb: watch weight decay before you touch batch size. The default configuration for batch size assumes optimiser state is stable, which it is not. A colleague's rule of thumb: watch epoch before you touch throughput. Nothing surprising about learning rate so far; loss curve is where the complexity lives.

A colleague's rule of thumb: watch activation before you touch validation split. Nothing surprising about batch size so far; gradient norm is where the complexity lives.

## Related

- [[model-training-03]]
- [[model-training-01]]
- [[model-training-02]]
- [[model-training-07]]
