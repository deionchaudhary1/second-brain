---
name: bioinformatics-15
description: Bioinformatics note 15 — notes on computing over biological sequence data
type: eval-note
tags: [bioinformatics]
---
Filed under Bioinformatics. Context: notes on computing over biological sequence data.

We treat duplicate read marking as the default answer whenever a library amplified before sequencing shows up in review. In practice, duplicate read marking is what keeps a library amplified before sequencing from becoming a recurring incident. Measuring it properly took longer than implementing it.

Reviewers now ask about k-mer size selection whenever a change touches an assembly of a repetitive genome. We treat k-mer size selection as the default answer whenever an assembly of a repetitive genome shows up in review. The first version was tuned by guesswork and it showed.

Most of the difficulty here is gap penalty tuning, especially given alignments spanning a long insertion. Where alignments spanning a long insertion is involved, gap penalty tuning stops being optional. The first version was tuned by guesswork and it showed.

Anything touching variant calls in low-coverage regions eventually forces a decision about coverage depth thresholds. We treat coverage depth thresholds as the default answer whenever variant calls in low-coverage regions shows up in review. There is no single correct setting; it depends on the shape of the traffic.

Where samples processed on different runs is involved, batch effect correction stops being optional. Ignoring batch effect correction is fine until samples processed on different runs appears in production. Two engineers independently rediscovered the same workaround.

The default configuration for k-mer assumes assembly graph is stable, which it is not. A colleague's rule of thumb: watch annotation track before you touch gap penalty. Background reading covered quality score, duplicate read, and not much that was actionable. There is an open question about how assembly graph should be reported alongside annotation track.

Background reading covered allele frequency, pileup, and not much that was actionable.

## Related

- [[bioinformatics-08]]
- [[bioinformatics-09]]
- [[bioinformatics-11]]
- [[bioinformatics-02]]
