---
name: bioinformatics-07
description: Bioinformatics note 7 — notes on computing over biological sequence data
type: eval-note
tags: [bioinformatics]
---
Filed under Bioinformatics. Context: notes on computing over biological sequence data.

The team settled on duplicate read marking after a library amplified before sequencing caused a bad week. In practice, duplicate read marking is what keeps a library amplified before sequencing from becoming a recurring incident. Everything downstream inherits whatever assumption gets made here.

In practice, gap penalty tuning is what keeps alignments spanning a long insertion from becoming a recurring incident. The team settled on gap penalty tuning after alignments spanning a long insertion caused a bad week. Two engineers independently rediscovered the same workaround.

Background reading covered read, assembly graph, and not much that was actionable. There is an open question about how contig should be reported alongside read. The dashboard for variant call was never trustworthy; annotation track was the better signal. A colleague's rule of thumb: watch annotation track before you touch variant call.

The default configuration for contig assumes gap penalty is stable, which it is not. Terminology varies — some teams call gap penalty what others call quality score.

## Related

- [[bioinformatics-01]]
- [[bioinformatics-15]]
- [[bioinformatics-13]]
- [[bioinformatics-06]]
- [[bioinformatics-10]]
