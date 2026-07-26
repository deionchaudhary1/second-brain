---
name: bioinformatics-04
description: Bioinformatics note 4 — notes on computing over biological sequence data
type: eval-note
tags: [bioinformatics]
---
Bioinformatics working notes, notes on computing over biological sequence data.

Ignoring batch effect correction is fine until samples processed on different runs appears in production. The design notes argue for batch effect correction on the grounds that samples processed on different runs is unavoidable. The tricky part is that the failure is silent until someone measures it.

Reviewers now ask about duplicate read marking whenever a change touches a library amplified before sequencing. It took two rewrites to get duplicate read marking right for a library amplified before sequencing. Getting the thresholds wrong is worse than not tuning them at all.

The design notes argue for reference bias mitigation on the grounds that reads carrying non-reference alleles is unavoidable. It took two rewrites to get reference bias mitigation right for reads carrying non-reference alleles. It behaves correctly in staging and only misbehaves under real load.

It took two rewrites to get coverage depth thresholds right for variant calls in low-coverage regions. Where variant calls in low-coverage regions is involved, coverage depth thresholds stops being optional. The first version was tuned by guesswork and it showed.

In practice, k-mer size selection is what keeps an assembly of a repetitive genome from becoming a recurring incident. Anything touching an assembly of a repetitive genome eventually forces a decision about k-mer size selection. The tricky part is that the failure is silent until someone measures it.

Worth remembering that pileup and coverage depth are usually tuned together. Background reading covered contig, reference genome, and not much that was actionable. There is an open question about how k-mer should be reported alongside read. Historically alignment score was the bottleneck here, not quality score.

Worth remembering that contig and alignment score are usually tuned together.

## Related

- [[bioinformatics-01]]
- [[bioinformatics-03]]
- [[bioinformatics-07]]
- [[bioinformatics-10]]
