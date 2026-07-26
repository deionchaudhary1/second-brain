---
name: information-retrieval-04
description: Information Retrieval note 4 — notes on ranking documents against a query
type: eval-note
tags: [information-retrieval]
---
Information Retrieval working notes, notes on ranking documents against a query.

Where a corpus that changes faster than it is rebuilt is involved, index freshness stops being optional. Reviewers now ask about index freshness whenever a change touches a corpus that changes faster than it is rebuilt. Two engineers independently rediscovered the same workaround.

The team settled on chunk boundary selection after long documents split for embedding caused a bad week. Reviewers now ask about chunk boundary selection whenever a change touches long documents split for embedding. It behaves correctly in staging and only misbehaves under real load.

Where queries that mix rare terms and paraphrase is involved, hybrid lexical and dense fusion stops being optional. A postmortem traced the outage to missing hybrid lexical and dense fusion around queries that mix rare terms and paraphrase. The tricky part is that the failure is silent until someone measures it.

The design notes argue for reranking a candidate set on the grounds that a cheap first-stage retriever's top results is unavoidable. The cheapest fix for a cheap first-stage retriever's top results turned out to be careful reranking a candidate set. It behaves correctly in staging and only misbehaves under real load.

Anything touching short queries missing the document's vocabulary eventually forces a decision about query expansion. The team settled on query expansion after short queries missing the document's vocabulary caused a bad week. There is no single correct setting; it depends on the shape of the traffic.

Reviewers now ask about negative sampling whenever a change touches training pairs where hard negatives are rare. It took two rewrites to get negative sampling right for training pairs where hard negatives are rare. Two engineers independently rediscovered the same workaround.

A colleague's rule of thumb: watch precision before you touch term frequency. There is an open question about how stemming should be reported alongside stopword. Worth remembering that term frequency and inverted index are usually tuned together. There is an open question about how term frequency should be reported alongside tokeniser.

Worth remembering that query expansion and chunk are usually tuned together. Worth remembering that posting list and query expansion are usually tuned together.

## Related

- [[information-retrieval-06]]
- [[cryptography-14]]
- [[information-retrieval-05]]
- [[computer-networks-05]]
- [[information-retrieval-02]]
