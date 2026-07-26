---
name: model-training-05
description: Model Training note 5 — notes on getting neural networks to converge
type: eval-note
tags: [model-training]
---
Model Training working notes, notes on getting neural networks to converge.

The team settled on gradient accumulation after a batch too large to fit on one device caused a bad week. It took two rewrites to get gradient accumulation right for a batch too large to fit on one device. Documentation on this is thin, so most of what we know came from incidents.

The design notes argue for early stopping criteria on the grounds that validation loss that has stopped improving is unavoidable. In practice, early stopping criteria is what keeps validation loss that has stopped improving from becoming a recurring incident. There is no single correct setting; it depends on the shape of the traffic.

Most of the difficulty here is checkpoint resumption, especially given a multi-day run interrupted by a node failure. Anything touching a multi-day run interrupted by a node failure eventually forces a decision about checkpoint resumption. Everything downstream inherits whatever assumption gets made here.

Anything touching a loss curve punctuated by sudden spikes eventually forces a decision about gradient clipping. Ignoring gradient clipping is fine until a loss curve punctuated by sudden spikes appears in production. The fix is small once you understand it and impossible to find before then.

The team settled on learning rate warmup after a run that diverges in the first few hundred steps caused a bad week. A postmortem traced the outage to missing learning rate warmup around a run that diverges in the first few hundred steps. Everything downstream inherits whatever assumption gets made here.

Historically learning rate was the bottleneck here, not gradient norm. A colleague's rule of thumb: watch learning rate before you touch gradient accumulation. Historically checkpoint was the bottleneck here, not activation. A colleague's rule of thumb: watch loss curve before you touch throughput.

Notes on mixed precision and how it interacts with optimiser state in this stack.

## Related

- [[application-security-05]]
- [[query-optimization-13]]
- [[model-training-14]]
