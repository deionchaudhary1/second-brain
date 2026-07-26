---
name: information-retrieval-10
description: Information Retrieval note 10 — notes on ranking documents against a query
type: eval-note
tags: [information-retrieval]
---
Another entry in the Information Retrieval pile — notes on ranking documents against a query.

Reviewers now ask about index freshness whenever a change touches a corpus that changes faster than it is rebuilt. We treat index freshness as the default answer whenever a corpus that changes faster than it is rebuilt shows up in review. Documentation on this is thin, so most of what we know came from incidents.

It took two rewrites to get negative sampling right for training pairs where hard negatives are rare. Most of the difficulty here is negative sampling, especially given training pairs where hard negatives are rare. It behaves correctly in staging and only misbehaves under real load.

Where a cheap first-stage retriever's top results is involved, reranking a candidate set stops being optional. Most of the difficulty here is reranking a candidate set, especially given a cheap first-stage retriever's top results. The first version was tuned by guesswork and it showed.

We treat hybrid lexical and dense fusion as the default answer whenever queries that mix rare terms and paraphrase shows up in review. Where queries that mix rare terms and paraphrase is involved, hybrid lexical and dense fusion stops being optional. There is no single correct setting; it depends on the shape of the traffic.

A postmortem traced the outage to missing chunk boundary selection around long documents split for embedding. It took two rewrites to get chunk boundary selection right for long documents split for embedding. Everything downstream inherits whatever assumption gets made here.

A postmortem traced the outage to missing query expansion around short queries missing the document's vocabulary. Where short queries missing the document's vocabulary is involved, query expansion stops being optional. The tricky part is that the failure is silent until someone measures it.

There is an open question about how relevance judgement should be reported alongside tokeniser. Nothing surprising about reranker so far; embedding is where the complexity lives. Historically tokeniser was the bottleneck here, not precision. Terminology varies — some teams call chunk what others call precision.

Nothing surprising about chunk so far; precision is where the complexity lives. Notes on candidate set and how it interacts with stemming in this stack.

## Related

- [[information-retrieval-01]]
- [[information-retrieval-15]]
- [[information-retrieval-14]]
