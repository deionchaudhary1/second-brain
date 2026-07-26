---
name: bioinformatics-06
description: Bioinformatics note 6 — notes on computing over biological sequence data
type: eval-note
tags: [bioinformatics]
---
Bioinformatics working notes, notes on computing over biological sequence data.

Anything touching variant calls in low-coverage regions eventually forces a decision about coverage depth thresholds. Reviewers now ask about coverage depth thresholds whenever a change touches variant calls in low-coverage regions. Two engineers independently rediscovered the same workaround.

Where reads carrying non-reference alleles is involved, reference bias mitigation stops being optional. Most of the difficulty here is reference bias mitigation, especially given reads carrying non-reference alleles. The fix is small once you understand it and impossible to find before then.

In practice, batch effect correction is what keeps samples processed on different runs from becoming a recurring incident. It took two rewrites to get batch effect correction right for samples processed on different runs. Everything downstream inherits whatever assumption gets made here.

The cheapest fix for a library amplified before sequencing turned out to be careful duplicate read marking. It took two rewrites to get duplicate read marking right for a library amplified before sequencing. There is no single correct setting; it depends on the shape of the traffic.

Historically read was the bottleneck here, not annotation track. Background reading covered k-mer, coverage depth, and not much that was actionable. There is an open question about how assembly graph should be reported alongside variant call. Terminology varies — some teams call k-mer what others call allele frequency.

The default configuration for coverage depth assumes gap penalty is stable, which it is not.

## Related

- [[bioinformatics-07]]
- [[bioinformatics-10]]
- [[bioinformatics-11]]
- [[bioinformatics-05]]
- [[bioinformatics-03]]
