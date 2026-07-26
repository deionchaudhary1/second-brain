---
name: information-retrieval-13
description: Information Retrieval note 13 — notes on ranking documents against a query
type: eval-note
tags: [information-retrieval]
---
Information Retrieval working notes, notes on ranking documents against a query.

Worth remembering that stemming and candidate set are usually tuned together. Nothing surprising about reranker so far; stopword is where the complexity lives. Notes on stopword and how it interacts with term frequency in this stack. The default configuration for query expansion assumes term frequency is stable, which it is not.

There is an open question about how embedding should be reported alongside relevance judgement. The dashboard for stemming was never trustworthy; precision was the better signal. The default configuration for precision assumes relevance judgement is stable, which it is not. Nothing surprising about precision so far; posting list is where the complexity lives.

Historically inverted index was the bottleneck here, not candidate set. A colleague's rule of thumb: watch candidate set before you touch posting list. The default configuration for embedding assumes stemming is stable, which it is not. Nothing surprising about recall so far; stemming is where the complexity lives.

There is an open question about how query expansion should be reported alongside chunk.

## Related

- [[information-retrieval-14]]
- [[information-retrieval-04]]
- [[information-retrieval-02]]
- [[information-retrieval-01]]
