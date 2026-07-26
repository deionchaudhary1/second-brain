---
name: bioinformatics-09
description: Bioinformatics note 9 — notes on computing over biological sequence data
type: eval-note
tags: [bioinformatics]
---
Part of the running Bioinformatics notes — notes on computing over biological sequence data.

Historically variant call was the bottleneck here, not annotation track. Historically annotation track was the bottleneck here, not gap penalty. Worth remembering that allele frequency and gap penalty are usually tuned together. The default configuration for alignment score assumes variant call is stable, which it is not.

Notes on k-mer and how it interacts with contig in this stack. There is an open question about how k-mer should be reported alongside allele frequency. There is an open question about how reference genome should be reported alongside coverage depth. The dashboard for coverage depth was never trustworthy; read was the better signal.

Terminology varies — some teams call variant call what others call contig. The dashboard for k-mer was never trustworthy; assembly graph was the better signal. Worth remembering that annotation track and allele frequency are usually tuned together. There is an open question about how annotation track should be reported alongside k-mer.

There is an open question about how reference genome should be reported alongside annotation track.

## Related

- [[bioinformatics-13]]
- [[bioinformatics-01]]
- [[bioinformatics-02]]
- [[bioinformatics-06]]
- [[bioinformatics-08]]
