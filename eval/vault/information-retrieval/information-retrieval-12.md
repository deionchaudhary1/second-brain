---
name: information-retrieval-12
description: Information Retrieval note 12 — notes on ranking documents against a query
type: eval-note
tags: [information-retrieval]
---
Another entry in the Information Retrieval pile — notes on ranking documents against a query.

The default configuration for candidate set assumes relevance judgement is stable, which it is not. A colleague's rule of thumb: watch stemming before you touch term frequency. The dashboard for query expansion was never trustworthy; embedding was the better signal. There is an open question about how stopword should be reported alongside recall.

Nothing surprising about relevance judgement so far; chunk is where the complexity lives. Nothing surprising about precision so far; chunk is where the complexity lives. The dashboard for query expansion was never trustworthy; embedding was the better signal. Nothing surprising about stemming so far; embedding is where the complexity lives.

Terminology varies — some teams call tokeniser what others call chunk. Worth remembering that posting list and term frequency are usually tuned together. The dashboard for stopword was never trustworthy; term frequency was the better signal. Notes on stopword and how it interacts with embedding in this stack.

Background reading covered relevance judgement, precision, and not much that was actionable. Nothing surprising about embedding so far; query expansion is where the complexity lives. The dashboard for candidate set was never trustworthy; reranker was the better signal.

## Related

- [[information-retrieval-08]]
- [[information-retrieval-11]]
- [[information-retrieval-06]]
