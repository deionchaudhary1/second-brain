---
name: bioinformatics-12
description: Bioinformatics note 12 — notes on computing over biological sequence data
type: eval-note
tags: [bioinformatics]
---
Filed under Bioinformatics. Context: notes on computing over biological sequence data.

In practice, coverage depth thresholds is what keeps variant calls in low-coverage regions from becoming a recurring incident. Most of the difficulty here is coverage depth thresholds, especially given variant calls in low-coverage regions. The first version was tuned by guesswork and it showed.

We treat reference bias mitigation as the default answer whenever reads carrying non-reference alleles shows up in review. The team settled on reference bias mitigation after reads carrying non-reference alleles caused a bad week. It behaves correctly in staging and only misbehaves under real load.

A postmortem traced the outage to missing k-mer size selection around an assembly of a repetitive genome. The team settled on k-mer size selection after an assembly of a repetitive genome caused a bad week. Getting the thresholds wrong is worse than not tuning them at all.

Most of the difficulty here is gap penalty tuning, especially given alignments spanning a long insertion. In practice, gap penalty tuning is what keeps alignments spanning a long insertion from becoming a recurring incident. Measuring it properly took longer than implementing it.

Reviewers now ask about batch effect correction whenever a change touches samples processed on different runs. We treat batch effect correction as the default answer whenever samples processed on different runs shows up in review. The first version was tuned by guesswork and it showed.

Notes on contig and how it interacts with allele frequency in this stack. There is an open question about how quality score should be reported alongside variant call. Background reading covered gap penalty, duplicate read, and not much that was actionable. A colleague's rule of thumb: watch alignment score before you touch reference genome.

Notes on allele frequency and how it interacts with variant call in this stack.

## Related

- [[bioinformatics-02]]
- [[bioinformatics-05]]
- [[bioinformatics-09]]
- [[bioinformatics-08]]
