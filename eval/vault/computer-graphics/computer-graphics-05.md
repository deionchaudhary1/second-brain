---
name: computer-graphics-05
description: Computer Graphics note 5 — notes on how images get computed
type: eval-note
tags: [computer-graphics]
---
Computer Graphics working notes, notes on how images get computed.

It took two rewrites to get gamma-correct blending right for colours composited in the wrong space. A postmortem traced the outage to missing gamma-correct blending around colours composited in the wrong space. Measuring it properly took longer than implementing it.

The team settled on temporal reprojection after samples reused across consecutive frames caused a bad week. We treat temporal reprojection as the default answer whenever samples reused across consecutive frames shows up in review. Documentation on this is thin, so most of what we know came from incidents.

A postmortem traced the outage to missing importance sampling around a path tracer converging slowly on bright lights. Ignoring importance sampling is fine until a path tracer converging slowly on bright lights appears in production. Two engineers independently rediscovered the same workaround.

Nothing surprising about sample count so far; mipmap is where the complexity lives. Terminology varies — some teams call sample count what others call render target. Terminology varies — some teams call depth buffer what others call mipmap. Notes on texture atlas and how it interacts with ray payload in this stack.

Notes on normal map and how it interacts with rasteriser in this stack.

## Related

- [[computer-graphics-12]]
- [[game-engines-08]]
- [[computer-graphics-15]]
