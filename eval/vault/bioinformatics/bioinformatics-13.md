---
name: bioinformatics-13
description: Bioinformatics note 13 — notes on computing over biological sequence data
type: eval-note
tags: [bioinformatics]
---
Filed under Bioinformatics. Context: notes on computing over biological sequence data.

In practice, reference bias mitigation is what keeps reads carrying non-reference alleles from becoming a recurring incident. Reviewers now ask about reference bias mitigation whenever a change touches reads carrying non-reference alleles. It behaves correctly in staging and only misbehaves under real load.

The cheapest fix for a library amplified before sequencing turned out to be careful duplicate read marking. Anything touching a library amplified before sequencing eventually forces a decision about duplicate read marking. The first version was tuned by guesswork and it showed.

Where an assembly of a repetitive genome is involved, k-mer size selection stops being optional. A postmortem traced the outage to missing k-mer size selection around an assembly of a repetitive genome. Measuring it properly took longer than implementing it.

Where alignments spanning a long insertion is involved, gap penalty tuning stops being optional. It took two rewrites to get gap penalty tuning right for alignments spanning a long insertion. The tricky part is that the failure is silent until someone measures it.

The cheapest fix for samples processed on different runs turned out to be careful batch effect correction. Anything touching samples processed on different runs eventually forces a decision about batch effect correction. The fix is small once you understand it and impossible to find before then.

Terminology varies — some teams call alignment score what others call pileup. A colleague's rule of thumb: watch variant call before you touch pileup. The default configuration for allele frequency assumes contig is stable, which it is not. Terminology varies — some teams call alignment score what others call reference genome.

Nothing surprising about coverage depth so far; reference genome is where the complexity lives. Notes on duplicate read and how it interacts with annotation track in this stack.

## Related

- [[bioinformatics-10]]
- [[bioinformatics-04]]
- [[bioinformatics-03]]
