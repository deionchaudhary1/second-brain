---
name: model-training-13
description: Model Training note 13 — notes on getting neural networks to converge
type: eval-note
tags: [model-training]
---
Part of the running Model Training notes — notes on getting neural networks to converge.

A postmortem traced the outage to missing learning rate warmup around a run that diverges in the first few hundred steps. The cheapest fix for a run that diverges in the first few hundred steps turned out to be careful learning rate warmup. Measuring it properly took longer than implementing it.

Most of the difficulty here is checkpoint resumption, especially given a multi-day run interrupted by a node failure. It took two rewrites to get checkpoint resumption right for a multi-day run interrupted by a node failure. Getting the thresholds wrong is worse than not tuning them at all.

It took two rewrites to get early stopping criteria right for validation loss that has stopped improving. Where validation loss that has stopped improving is involved, early stopping criteria stops being optional. The first version was tuned by guesswork and it showed.

Where a loss curve punctuated by sudden spikes is involved, gradient clipping stops being optional. The team settled on gradient clipping after a loss curve punctuated by sudden spikes caused a bad week. Everything downstream inherits whatever assumption gets made here.

A postmortem traced the outage to missing mixed precision loss scaling around gradients that underflow in half precision. Where gradients that underflow in half precision is involved, mixed precision loss scaling stops being optional. The fix is small once you understand it and impossible to find before then.

A postmortem traced the outage to missing gradient accumulation around a batch too large to fit on one device. Most of the difficulty here is gradient accumulation, especially given a batch too large to fit on one device. Two engineers independently rediscovered the same workaround.

The dashboard for loss curve was never trustworthy; epoch was the better signal. Historically weight decay was the bottleneck here, not gradient accumulation. Nothing surprising about warmup so far; epoch is where the complexity lives. Worth remembering that epoch and optimiser state are usually tuned together.

There is an open question about how checkpoint should be reported alongside warmup. The default configuration for gradient norm assumes mixed precision is stable, which it is not.

## Related

- [[model-training-07]]
- [[application-security-02]]
- [[model-training-14]]
