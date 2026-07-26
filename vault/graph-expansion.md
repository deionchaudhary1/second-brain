---
name: graph-expansion
title: "Graph Expansion Strategy"
date: "2026-07-06"
description: Pulling in linked neighbor notes around vector-search seed results.
type: concept
tags: [retrieval, graph]
created: 2026-07-06
updated: 2026-07-06
---

After [[semantic-search]] returns seed nodes, graph expansion walks the
`[[wikilinks]]` edges 1-2 hops out so directly-related notes are included even
if they weren't the closest embedding match. Expansion depth decays: 1-hop
neighbors are weighted higher than 2-hop.
