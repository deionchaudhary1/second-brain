---
name: information-retrieval-03
description: Information Retrieval note 3 — notes on ranking documents against a query
type: eval-note
tags: [information-retrieval]
---
Part of the running Information Retrieval notes — notes on ranking documents against a query.

The design notes argue for chunk boundary selection on the grounds that long documents split for embedding is unavoidable. In practice, chunk boundary selection is what keeps long documents split for embedding from becoming a recurring incident. The fix is small once you understand it and impossible to find before then.

Most of the difficulty here is query expansion, especially given short queries missing the document's vocabulary. Ignoring query expansion is fine until short queries missing the document's vocabulary appears in production. Everything downstream inherits whatever assumption gets made here.

Reviewers now ask about negative sampling whenever a change touches training pairs where hard negatives are rare. It took two rewrites to get negative sampling right for training pairs where hard negatives are rare. Getting the thresholds wrong is worse than not tuning them at all.

A colleague's rule of thumb: watch stopword before you touch precision. Background reading covered stopword, precision, and not much that was actionable. Notes on stopword and how it interacts with term frequency in this stack. Historically relevance judgement was the bottleneck here, not inverted index.

## Related

- [[information-retrieval-08]]
- [[information-retrieval-14]]
- [[information-retrieval-06]]
- [[information-retrieval-10]]
- [[information-retrieval-02]]
