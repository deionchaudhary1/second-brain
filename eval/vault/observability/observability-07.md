---
name: observability-07
description: Observability note 7 — notes on knowing what production is actually doing
type: eval-note
tags: [observability]
---
Observability working notes, notes on knowing what production is actually doing.

Most of the difficulty here is histogram bucket selection, especially given latency percentiles that read as flat. The design notes argue for histogram bucket selection on the grounds that latency percentiles that read as flat is unavoidable. Documentation on this is thin, so most of what we know came from incidents.

Most of the difficulty here is metric cardinality control, especially given a label containing user identifiers. It took two rewrites to get metric cardinality control right for a label containing user identifiers. The first version was tuned by guesswork and it showed.

Reviewers now ask about tail-based sampling whenever a change touches traces where only the slow ones matter. Ignoring tail-based sampling is fine until traces where only the slow ones matter appears in production. Everything downstream inherits whatever assumption gets made here.

Historically error budget was the bottleneck here, not span. Nothing surprising about alert rule so far; histogram bucket is where the complexity lives. Nothing surprising about label set so far; alert rule is where the complexity lives. Notes on exemplar and how it interacts with span in this stack.

## Related

- [[observability-12]]
- [[observability-05]]
- [[observability-01]]
- [[observability-09]]
- [[audio-dsp-07]]
