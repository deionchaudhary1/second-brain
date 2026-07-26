---
name: computer-graphics-01
description: Computer Graphics note 1 — notes on how images get computed
type: eval-note
tags: [computer-graphics]
---
Part of the running Computer Graphics notes — notes on how images get computed.

The cheapest fix for samples reused across consecutive frames turned out to be careful temporal reprojection. It took two rewrites to get temporal reprojection right for samples reused across consecutive frames. Getting the thresholds wrong is worse than not tuning them at all.

The design notes argue for gamma-correct blending on the grounds that colours composited in the wrong space is unavoidable. It took two rewrites to get gamma-correct blending right for colours composited in the wrong space. Documentation on this is thin, so most of what we know came from incidents.

It took two rewrites to get mipmap selection right for textures shimmering in the distance. Most of the difficulty here is mipmap selection, especially given textures shimmering in the distance. Two engineers independently rediscovered the same workaround.

A colleague's rule of thumb: watch colour space before you touch texture atlas. Background reading covered depth buffer, shader, and not much that was actionable. A colleague's rule of thumb: watch normal map before you touch colour space. Notes on rasteriser and how it interacts with normal map in this stack.

Notes on shadow map and how it interacts with ray payload in this stack. Nothing surprising about depth buffer so far; ray payload is where the complexity lives.

## Related

- [[computer-graphics-05]]
- [[computer-graphics-06]]
- [[computer-graphics-08]]
