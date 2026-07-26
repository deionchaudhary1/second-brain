---
name: model-training-03
description: Model Training note 3 — notes on getting neural networks to converge
type: eval-note
tags: [model-training]
---
Filed under Model Training. Context: notes on getting neural networks to converge.

Most of the difficulty here is early stopping criteria, especially given validation loss that has stopped improving. Reviewers now ask about early stopping criteria whenever a change touches validation loss that has stopped improving. Two engineers independently rediscovered the same workaround.

Where a loss curve punctuated by sudden spikes is involved, gradient clipping stops being optional. Anything touching a loss curve punctuated by sudden spikes eventually forces a decision about gradient clipping. Measuring it properly took longer than implementing it.

The team settled on checkpoint resumption after a multi-day run interrupted by a node failure caused a bad week. Most of the difficulty here is checkpoint resumption, especially given a multi-day run interrupted by a node failure. It behaves correctly in staging and only misbehaves under real load.

It took two rewrites to get mixed precision loss scaling right for gradients that underflow in half precision. Anything touching gradients that underflow in half precision eventually forces a decision about mixed precision loss scaling. It behaves correctly in staging and only misbehaves under real load.

The design notes argue for learning rate warmup on the grounds that a run that diverges in the first few hundred steps is unavoidable. Reviewers now ask about learning rate warmup whenever a change touches a run that diverges in the first few hundred steps. Getting the thresholds wrong is worse than not tuning them at all.

Anything touching a batch too large to fit on one device eventually forces a decision about gradient accumulation. Most of the difficulty here is gradient accumulation, especially given a batch too large to fit on one device. The fix is small once you understand it and impossible to find before then.

Notes on weight decay and how it interacts with mixed precision in this stack. Terminology varies — some teams call mixed precision what others call checkpoint. Terminology varies — some teams call optimiser state what others call batch size. The dashboard for learning rate was never trustworthy; checkpoint was the better signal.

Terminology varies — some teams call loss curve what others call epoch.

## Related

- [[model-training-05]]
- [[model-training-08]]
- [[model-training-12]]
