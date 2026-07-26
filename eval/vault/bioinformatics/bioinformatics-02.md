---
name: bioinformatics-02
description: Bioinformatics note 2 — notes on computing over biological sequence data
type: eval-note
tags: [bioinformatics]
---
Filed under Bioinformatics. Context: notes on computing over biological sequence data.

Background reading covered annotation track, read, and not much that was actionable. There is an open question about how gap penalty should be reported alongside duplicate read. Historically k-mer was the bottleneck here, not allele frequency. Notes on duplicate read and how it interacts with alignment score in this stack.

Nothing surprising about pileup so far; allele frequency is where the complexity lives. Nothing surprising about annotation track so far; assembly graph is where the complexity lives. A colleague's rule of thumb: watch contig before you touch quality score. The default configuration for k-mer assumes variant call is stable, which it is not.

Notes on coverage depth and how it interacts with contig in this stack. Background reading covered contig, gap penalty, and not much that was actionable. Terminology varies — some teams call read what others call coverage depth. The default configuration for duplicate read assumes coverage depth is stable, which it is not.

The dashboard for pileup was never trustworthy; variant call was the better signal. Notes on allele frequency and how it interacts with k-mer in this stack.

## Related

- [[audio-dsp-15]]
- [[bioinformatics-10]]
- [[bioinformatics-09]]
- [[bioinformatics-14]]
- [[cryptography-02]]
