---
name: semantic-search
title: "Semantic Search Methodology"
date: "2026-07-06"
description: Retrieving notes by embedding similarity instead of exact keyword match.
type: concept
tags: [retrieval, embeddings]
created: 2026-07-06
updated: 2026-07-06
---

Semantic search ranks notes by cosine similarity between a query embedding and
each note's embedding, rather than requiring literal keyword overlap. See
[[vector-embeddings]] for how the vectors are produced and [[graph-expansion]]
for how seed results get expanded via links.
