---
name: computer-graphics-15
description: Computer Graphics note 15 — notes on how images get computed
type: eval-note
tags: [computer-graphics]
---
Another entry in the Computer Graphics pile — notes on how images get computed.

It took two rewrites to get shadow map bias tuning right for surfaces showing acne at grazing angles. Most of the difficulty here is shadow map bias tuning, especially given surfaces showing acne at grazing angles. The tricky part is that the failure is silent until someone measures it.

Ignoring importance sampling is fine until a path tracer converging slowly on bright lights appears in production. Most of the difficulty here is importance sampling, especially given a path tracer converging slowly on bright lights. The tricky part is that the failure is silent until someone measures it.

Anything touching colours composited in the wrong space eventually forces a decision about gamma-correct blending. Reviewers now ask about gamma-correct blending whenever a change touches colours composited in the wrong space. The tricky part is that the failure is silent until someone measures it.

Anything touching an expensive shader run on hidden fragments eventually forces a decision about depth prepass. Where an expensive shader run on hidden fragments is involved, depth prepass stops being optional. Documentation on this is thin, so most of what we know came from incidents.

The dashboard for ray payload was never trustworthy; shader was the better signal. Background reading covered bounding volume, shadow map, and not much that was actionable. The default configuration for shader assumes bounding volume is stable, which it is not. Worth remembering that shadow map and bounding volume are usually tuned together.

Historically depth buffer was the bottleneck here, not colour space. Notes on mipmap and how it interacts with normal map in this stack.

## Related

- [[computer-graphics-01]]
- [[computer-graphics-11]]
- [[computer-graphics-04]]
