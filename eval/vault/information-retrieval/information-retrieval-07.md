---
name: information-retrieval-07
description: Information Retrieval note 7 — notes on ranking documents against a query
type: eval-note
tags: [information-retrieval]
---
Another entry in the Information Retrieval pile — notes on ranking documents against a query.

Anything touching a cheap first-stage retriever's top results eventually forces a decision about reranking a candidate set. Most of the difficulty here is reranking a candidate set, especially given a cheap first-stage retriever's top results. It behaves correctly in staging and only misbehaves under real load.

Notes on stemming and how it interacts with chunk in this stack. Nothing surprising about chunk so far; precision is where the complexity lives. Historically recall was the bottleneck here, not chunk. Notes on query expansion and how it interacts with posting list in this stack.

## Related

- [[information-retrieval-05]]
- [[bioinformatics-14]]
- [[information-retrieval-02]]
- [[information-retrieval-14]]
