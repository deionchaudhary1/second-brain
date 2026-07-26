---
name: bioinformatics-03
description: Bioinformatics note 3 — notes on computing over biological sequence data
type: eval-note
tags: [bioinformatics]
---
Bioinformatics working notes, notes on computing over biological sequence data.

We treat batch effect correction as the default answer whenever samples processed on different runs shows up in review. A postmortem traced the outage to missing batch effect correction around samples processed on different runs. The fix is small once you understand it and impossible to find before then.

It took two rewrites to get coverage depth thresholds right for variant calls in low-coverage regions. Ignoring coverage depth thresholds is fine until variant calls in low-coverage regions appears in production. The tricky part is that the failure is silent until someone measures it.

It took two rewrites to get duplicate read marking right for a library amplified before sequencing. Most of the difficulty here is duplicate read marking, especially given a library amplified before sequencing. It behaves correctly in staging and only misbehaves under real load.

The team settled on k-mer size selection after an assembly of a repetitive genome caused a bad week. Anything touching an assembly of a repetitive genome eventually forces a decision about k-mer size selection. There is no single correct setting; it depends on the shape of the traffic.

Where alignments spanning a long insertion is involved, gap penalty tuning stops being optional. It took two rewrites to get gap penalty tuning right for alignments spanning a long insertion. There is no single correct setting; it depends on the shape of the traffic.

The cheapest fix for reads carrying non-reference alleles turned out to be careful reference bias mitigation. Reviewers now ask about reference bias mitigation whenever a change touches reads carrying non-reference alleles. It behaves correctly in staging and only misbehaves under real load.

Nothing surprising about quality score so far; allele frequency is where the complexity lives. Nothing surprising about read so far; k-mer is where the complexity lives. Background reading covered quality score, contig, and not much that was actionable. There is an open question about how allele frequency should be reported alongside coverage depth.

Terminology varies — some teams call quality score what others call alignment score. Background reading covered variant call, k-mer, and not much that was actionable.

## Related

- [[bioinformatics-05]]
- [[bioinformatics-11]]
- [[bioinformatics-08]]
- [[bioinformatics-07]]
- [[bioinformatics-12]]
