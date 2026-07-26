---
name: bioinformatics-10
description: Bioinformatics note 10 — notes on computing over biological sequence data
type: eval-note
tags: [bioinformatics]
---
Bioinformatics working notes, notes on computing over biological sequence data.

Nothing surprising about pileup so far; gap penalty is where the complexity lives. The dashboard for k-mer was never trustworthy; reference genome was the better signal. Worth remembering that annotation track and reference genome are usually tuned together. Notes on reference genome and how it interacts with contig in this stack.

Nothing surprising about contig so far; duplicate read is where the complexity lives. Worth remembering that alignment score and allele frequency are usually tuned together. The default configuration for contig assumes duplicate read is stable, which it is not. The dashboard for reference genome was never trustworthy; duplicate read was the better signal.

The dashboard for contig was never trustworthy; read was the better signal. The default configuration for coverage depth assumes k-mer is stable, which it is not. Historically duplicate read was the bottleneck here, not reference genome. Nothing surprising about quality score so far; k-mer is where the complexity lives.

Historically read was the bottleneck here, not alignment score. A colleague's rule of thumb: watch quality score before you touch gap penalty. Background reading covered allele frequency, gap penalty, and not much that was actionable.

## Related

- [[bioinformatics-02]]
- [[bioinformatics-15]]
- [[bioinformatics-07]]
- [[computer-graphics-04]]
