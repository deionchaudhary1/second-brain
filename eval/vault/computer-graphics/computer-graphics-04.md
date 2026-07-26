---
name: computer-graphics-04
description: Computer Graphics note 4 — notes on how images get computed
type: eval-note
tags: [computer-graphics]
---
Computer Graphics working notes, notes on how images get computed.

Most of the difficulty here is gamma-correct blending, especially given colours composited in the wrong space. In practice, gamma-correct blending is what keeps colours composited in the wrong space from becoming a recurring incident. The first version was tuned by guesswork and it showed.

It took two rewrites to get shadow map bias tuning right for surfaces showing acne at grazing angles. Anything touching surfaces showing acne at grazing angles eventually forces a decision about shadow map bias tuning. The fix is small once you understand it and impossible to find before then.

Ignoring mipmap selection is fine until textures shimmering in the distance appears in production. Reviewers now ask about mipmap selection whenever a change touches textures shimmering in the distance. The fix is small once you understand it and impossible to find before then.

In practice, importance sampling is what keeps a path tracer converging slowly on bright lights from becoming a recurring incident. The design notes argue for importance sampling on the grounds that a path tracer converging slowly on bright lights is unavoidable. Measuring it properly took longer than implementing it.

Nothing surprising about normal map so far; shader is where the complexity lives. Nothing surprising about bounding volume so far; rasteriser is where the complexity lives. Background reading covered shadow map, importance sampling, and not much that was actionable. Background reading covered texture atlas, shadow map, and not much that was actionable.

Worth remembering that colour space and bounding volume are usually tuned together.

## Related

- [[computer-graphics-01]]
- [[computer-graphics-08]]
- [[computer-graphics-05]]
- [[computer-graphics-13]]
