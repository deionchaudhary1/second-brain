---
name: information-retrieval-09
description: Information Retrieval note 9 — notes on ranking documents against a query
type: eval-note
tags: [information-retrieval]
---
Part of the running Information Retrieval notes — notes on ranking documents against a query.

We treat reranking a candidate set as the default answer whenever a cheap first-stage retriever's top results shows up in review. The team settled on reranking a candidate set after a cheap first-stage retriever's top results caused a bad week. Two engineers independently rediscovered the same workaround.

It took two rewrites to get query expansion right for short queries missing the document's vocabulary. The team settled on query expansion after short queries missing the document's vocabulary caused a bad week. It behaves correctly in staging and only misbehaves under real load.

Where a corpus that changes faster than it is rebuilt is involved, index freshness stops being optional. In practice, index freshness is what keeps a corpus that changes faster than it is rebuilt from becoming a recurring incident. Getting the thresholds wrong is worse than not tuning them at all.

The design notes argue for negative sampling on the grounds that training pairs where hard negatives are rare is unavoidable. A postmortem traced the outage to missing negative sampling around training pairs where hard negatives are rare. Two engineers independently rediscovered the same workaround.

The default configuration for embedding assumes inverted index is stable, which it is not. Worth remembering that stemming and query expansion are usually tuned together. Background reading covered chunk, stopword, and not much that was actionable. Nothing surprising about chunk so far; tokeniser is where the complexity lives.

Nothing surprising about reranker so far; stemming is where the complexity lives.

## Related

- [[information-retrieval-14]]
- [[game-engines-02]]
- [[cryptography-04]]
- [[information-retrieval-07]]
