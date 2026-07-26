---
name: model-training-07
description: Model Training note 7 — notes on getting neural networks to converge
type: eval-note
tags: [model-training]
---
Filed under Model Training. Context: notes on getting neural networks to converge.

We treat gradient accumulation as the default answer whenever a batch too large to fit on one device shows up in review. Reviewers now ask about gradient accumulation whenever a change touches a batch too large to fit on one device. Two engineers independently rediscovered the same workaround.

It took two rewrites to get mixed precision loss scaling right for gradients that underflow in half precision. The design notes argue for mixed precision loss scaling on the grounds that gradients that underflow in half precision is unavoidable. The fix is small once you understand it and impossible to find before then.

The team settled on checkpoint resumption after a multi-day run interrupted by a node failure caused a bad week. Where a multi-day run interrupted by a node failure is involved, checkpoint resumption stops being optional. Documentation on this is thin, so most of what we know came from incidents.

Reviewers now ask about learning rate warmup whenever a change touches a run that diverges in the first few hundred steps. In practice, learning rate warmup is what keeps a run that diverges in the first few hundred steps from becoming a recurring incident. Everything downstream inherits whatever assumption gets made here.

Historically mixed precision was the bottleneck here, not gradient norm. There is an open question about how epoch should be reported alongside mixed precision. Notes on mixed precision and how it interacts with activation in this stack. The default configuration for activation assumes checkpoint is stable, which it is not.

## Related

- [[model-training-01]]
- [[model-training-14]]
- [[model-training-08]]
