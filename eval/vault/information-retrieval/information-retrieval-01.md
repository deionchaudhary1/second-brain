---
name: information-retrieval-01
description: Information Retrieval note 1 — notes on ranking documents against a query
type: eval-note
tags: [information-retrieval]
---
Part of the running Information Retrieval notes — notes on ranking documents against a query.

Where a cheap first-stage retriever's top results is involved, reranking a candidate set stops being optional. The team settled on reranking a candidate set after a cheap first-stage retriever's top results caused a bad week. The tricky part is that the failure is silent until someone measures it.

Reviewers now ask about query expansion whenever a change touches short queries missing the document's vocabulary. It took two rewrites to get query expansion right for short queries missing the document's vocabulary. It behaves correctly in staging and only misbehaves under real load.

Most of the difficulty here is hybrid lexical and dense fusion, especially given queries that mix rare terms and paraphrase. Ignoring hybrid lexical and dense fusion is fine until queries that mix rare terms and paraphrase appears in production. Measuring it properly took longer than implementing it.

Ignoring index freshness is fine until a corpus that changes faster than it is rebuilt appears in production. Anything touching a corpus that changes faster than it is rebuilt eventually forces a decision about index freshness. Documentation on this is thin, so most of what we know came from incidents.

Notes on query expansion and how it interacts with inverted index in this stack. Notes on candidate set and how it interacts with relevance judgement in this stack. Notes on embedding and how it interacts with chunk in this stack. A colleague's rule of thumb: watch chunk before you touch relevance judgement.

The default configuration for stemming assumes tokeniser is stable, which it is not. A colleague's rule of thumb: watch candidate set before you touch query expansion.

## Related

- [[information-retrieval-12]]
- [[api-design-03]]
- [[information-retrieval-06]]
- [[information-retrieval-05]]
