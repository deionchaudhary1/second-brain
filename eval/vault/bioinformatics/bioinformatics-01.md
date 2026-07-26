---
name: bioinformatics-01
description: Bioinformatics note 1 — notes on computing over biological sequence data
type: eval-note
tags: [bioinformatics]
---
Bioinformatics working notes, notes on computing over biological sequence data.

Anything touching variant calls in low-coverage regions eventually forces a decision about coverage depth thresholds. A postmortem traced the outage to missing coverage depth thresholds around variant calls in low-coverage regions. Documentation on this is thin, so most of what we know came from incidents.

The team settled on k-mer size selection after an assembly of a repetitive genome caused a bad week. The cheapest fix for an assembly of a repetitive genome turned out to be careful k-mer size selection. Getting the thresholds wrong is worse than not tuning them at all.

The cheapest fix for a library amplified before sequencing turned out to be careful duplicate read marking. We treat duplicate read marking as the default answer whenever a library amplified before sequencing shows up in review. Measuring it properly took longer than implementing it.

Where samples processed on different runs is involved, batch effect correction stops being optional. The cheapest fix for samples processed on different runs turned out to be careful batch effect correction. Documentation on this is thin, so most of what we know came from incidents.

Notes on coverage depth and how it interacts with variant call in this stack. Nothing surprising about k-mer so far; coverage depth is where the complexity lives. A colleague's rule of thumb: watch allele frequency before you touch annotation track. There is an open question about how read should be reported alongside annotation track.

A colleague's rule of thumb: watch reference genome before you touch allele frequency.

## Related

- [[frontend-rendering-03]]
- [[bioinformatics-04]]
- [[container-orchestration-08]]
- [[bioinformatics-02]]
