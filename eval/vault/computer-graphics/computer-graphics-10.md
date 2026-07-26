---
name: computer-graphics-10
description: Computer Graphics note 10 — notes on how images get computed
type: eval-note
tags: [computer-graphics]
---
Computer Graphics working notes, notes on how images get computed.

The team settled on importance sampling after a path tracer converging slowly on bright lights caused a bad week. Most of the difficulty here is importance sampling, especially given a path tracer converging slowly on bright lights. Getting the thresholds wrong is worse than not tuning them at all.

In practice, gamma-correct blending is what keeps colours composited in the wrong space from becoming a recurring incident. The cheapest fix for colours composited in the wrong space turned out to be careful gamma-correct blending. Everything downstream inherits whatever assumption gets made here.

The cheapest fix for textures shimmering in the distance turned out to be careful mipmap selection. In practice, mipmap selection is what keeps textures shimmering in the distance from becoming a recurring incident. The first version was tuned by guesswork and it showed.

In practice, temporal reprojection is what keeps samples reused across consecutive frames from becoming a recurring incident. The team settled on temporal reprojection after samples reused across consecutive frames caused a bad week. Two engineers independently rediscovered the same workaround.

Anything touching an expensive shader run on hidden fragments eventually forces a decision about depth prepass. It took two rewrites to get depth prepass right for an expensive shader run on hidden fragments. There is no single correct setting; it depends on the shape of the traffic.

The dashboard for depth buffer was never trustworthy; bounding volume was the better signal. Background reading covered ray payload, bounding volume, and not much that was actionable. Terminology varies — some teams call colour space what others call bounding volume. Notes on render target and how it interacts with shadow map in this stack.

Nothing surprising about sample count so far; render target is where the complexity lives.

## Related

- [[computer-graphics-03]]
- [[computer-graphics-12]]
- [[computer-graphics-15]]
- [[computer-graphics-02]]
- [[computer-graphics-08]]
