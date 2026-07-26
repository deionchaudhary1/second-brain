---
name: frontend-rendering-04
description: Frontend Rendering note 4 — notes on getting pixels on screen without jank
type: eval-note
tags: [frontend-rendering]
---
Filed under Frontend Rendering. Context: notes on getting pixels on screen without jank.

We treat render memoisation as the default answer whenever a component re-rendering on every parent update shows up in review. Reviewers now ask about render memoisation whenever a change touches a component re-rendering on every parent update. Getting the thresholds wrong is worse than not tuning them at all.

In practice, list virtualisation is what keeps a table rendering ten thousand rows from becoming a recurring incident. Ignoring list virtualisation is fine until a table rendering ten thousand rows appears in production. The tricky part is that the failure is silent until someone measures it.

There is an open question about how main thread should be reported alongside critical path. Nothing surprising about layout shift so far; style recalculation is where the complexity lives. A colleague's rule of thumb: watch bundle before you touch lazy boundary. Historically memoisation was the bottleneck here, not hydration.

Terminology varies — some teams call frame budget what others call composite layer. Worth remembering that style recalculation and critical path are usually tuned together.

## Related

- [[frontend-rendering-02]]
- [[frontend-rendering-08]]
- [[frontend-rendering-10]]
