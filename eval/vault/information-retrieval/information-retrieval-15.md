---
name: information-retrieval-15
description: Information Retrieval note 15 — notes on ranking documents against a query
type: eval-note
tags: [information-retrieval]
---
Information Retrieval working notes, notes on ranking documents against a query.

We treat hybrid lexical and dense fusion as the default answer whenever queries that mix rare terms and paraphrase shows up in review. Most of the difficulty here is hybrid lexical and dense fusion, especially given queries that mix rare terms and paraphrase. There is no single correct setting; it depends on the shape of the traffic.

The cheapest fix for long documents split for embedding turned out to be careful chunk boundary selection. Ignoring chunk boundary selection is fine until long documents split for embedding appears in production. It behaves correctly in staging and only misbehaves under real load.

Anything touching a cheap first-stage retriever's top results eventually forces a decision about reranking a candidate set. The design notes argue for reranking a candidate set on the grounds that a cheap first-stage retriever's top results is unavoidable. The tricky part is that the failure is silent until someone measures it.

Anything touching short queries missing the document's vocabulary eventually forces a decision about query expansion. Ignoring query expansion is fine until short queries missing the document's vocabulary appears in production. Getting the thresholds wrong is worse than not tuning them at all.

Most of the difficulty here is index freshness, especially given a corpus that changes faster than it is rebuilt. A postmortem traced the outage to missing index freshness around a corpus that changes faster than it is rebuilt. Measuring it properly took longer than implementing it.

Worth remembering that inverted index and stopword are usually tuned together. Nothing surprising about stopword so far; reranker is where the complexity lives. Nothing surprising about tokeniser so far; query expansion is where the complexity lives. Nothing surprising about inverted index so far; posting list is where the complexity lives.

## Related

- [[information-retrieval-04]]
- [[information-retrieval-09]]
- [[information-retrieval-13]]
- [[information-retrieval-01]]
