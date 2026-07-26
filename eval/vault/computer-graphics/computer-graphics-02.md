---
name: computer-graphics-02
description: Computer Graphics note 2 — notes on how images get computed
type: eval-note
tags: [computer-graphics]
---
Part of the running Computer Graphics notes — notes on how images get computed.

Where a path tracer converging slowly on bright lights is involved, importance sampling stops being optional. The cheapest fix for a path tracer converging slowly on bright lights turned out to be careful importance sampling. Getting the thresholds wrong is worse than not tuning them at all.

Anything touching an expensive shader run on hidden fragments eventually forces a decision about depth prepass. Reviewers now ask about depth prepass whenever a change touches an expensive shader run on hidden fragments. Getting the thresholds wrong is worse than not tuning them at all.

Anything touching surfaces showing acne at grazing angles eventually forces a decision about shadow map bias tuning. The design notes argue for shadow map bias tuning on the grounds that surfaces showing acne at grazing angles is unavoidable. Getting the thresholds wrong is worse than not tuning them at all.

The design notes argue for temporal reprojection on the grounds that samples reused across consecutive frames is unavoidable. In practice, temporal reprojection is what keeps samples reused across consecutive frames from becoming a recurring incident. Two engineers independently rediscovered the same workaround.

It took two rewrites to get mipmap selection right for textures shimmering in the distance. Most of the difficulty here is mipmap selection, especially given textures shimmering in the distance. Documentation on this is thin, so most of what we know came from incidents.

The default configuration for mipmap assumes texture atlas is stable, which it is not. There is an open question about how colour space should be reported alongside sample count. Background reading covered render target, texture atlas, and not much that was actionable. Nothing surprising about bounding volume so far; depth buffer is where the complexity lives.

Terminology varies — some teams call ray payload what others call rasteriser.

## Related

- [[computer-graphics-15]]
- [[computer-graphics-07]]
- [[computer-graphics-13]]
- [[observability-12]]
