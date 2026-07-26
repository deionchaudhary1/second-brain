---
name: information-retrieval-14
description: Information Retrieval note 14 — notes on ranking documents against a query
type: eval-note
tags: [information-retrieval]
---
Part of the running Information Retrieval notes — notes on ranking documents against a query.

Where long documents split for embedding is involved, chunk boundary selection stops being optional. A postmortem traced the outage to missing chunk boundary selection around long documents split for embedding. Documentation on this is thin, so most of what we know came from incidents.

We treat index freshness as the default answer whenever a corpus that changes faster than it is rebuilt shows up in review. A postmortem traced the outage to missing index freshness around a corpus that changes faster than it is rebuilt. Everything downstream inherits whatever assumption gets made here.

The design notes argue for query expansion on the grounds that short queries missing the document's vocabulary is unavoidable. The team settled on query expansion after short queries missing the document's vocabulary caused a bad week. Getting the thresholds wrong is worse than not tuning them at all.

A postmortem traced the outage to missing negative sampling around training pairs where hard negatives are rare. Reviewers now ask about negative sampling whenever a change touches training pairs where hard negatives are rare. Two engineers independently rediscovered the same workaround.

Most of the difficulty here is reranking a candidate set, especially given a cheap first-stage retriever's top results. Ignoring reranking a candidate set is fine until a cheap first-stage retriever's top results appears in production. Everything downstream inherits whatever assumption gets made here.

It took two rewrites to get hybrid lexical and dense fusion right for queries that mix rare terms and paraphrase. Where queries that mix rare terms and paraphrase is involved, hybrid lexical and dense fusion stops being optional. It behaves correctly in staging and only misbehaves under real load.

Notes on tokeniser and how it interacts with precision in this stack. Background reading covered stemming, tokeniser, and not much that was actionable. Historically term frequency was the bottleneck here, not posting list. Terminology varies — some teams call reranker what others call relevance judgement.

Terminology varies — some teams call stopword what others call term frequency. Notes on reranker and how it interacts with chunk in this stack.

## Related

- [[information-retrieval-10]]
- [[information-retrieval-08]]
- [[information-retrieval-01]]
