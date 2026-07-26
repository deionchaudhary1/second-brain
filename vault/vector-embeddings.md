---
name: vector-embeddings
title: "Text Embedding Vectors"
date: "2026-07-06"
description: Dense numeric representations of text used for similarity comparison.
type: concept
tags: [embeddings]
created: 2026-07-06
updated: 2026-07-06
---

An embedding maps text to a fixed-length vector such that semantically similar
text maps to nearby vectors. This vault uses a local Ollama model
(`nomic-embed-text`) so embedding runs with no per-call API cost, since
[[semantic-search]] may run on every turn.
