---
name: computer-graphics-13
description: Computer Graphics note 13 — notes on how images get computed
type: eval-note
tags: [computer-graphics]
---
Computer Graphics working notes, notes on how images get computed.

Anything touching an expensive shader run on hidden fragments eventually forces a decision about depth prepass. Ignoring depth prepass is fine until an expensive shader run on hidden fragments appears in production. Measuring it properly took longer than implementing it.

Anything touching a path tracer converging slowly on bright lights eventually forces a decision about importance sampling. A postmortem traced the outage to missing importance sampling around a path tracer converging slowly on bright lights. Getting the thresholds wrong is worse than not tuning them at all.

The design notes argue for temporal reprojection on the grounds that samples reused across consecutive frames is unavoidable. We treat temporal reprojection as the default answer whenever samples reused across consecutive frames shows up in review. Measuring it properly took longer than implementing it.

We treat shadow map bias tuning as the default answer whenever surfaces showing acne at grazing angles shows up in review. In practice, shadow map bias tuning is what keeps surfaces showing acne at grazing angles from becoming a recurring incident. The fix is small once you understand it and impossible to find before then.

A colleague's rule of thumb: watch colour space before you touch importance sampling. A colleague's rule of thumb: watch normal map before you touch rasteriser. The dashboard for rasteriser was never trustworthy; texture atlas was the better signal. A colleague's rule of thumb: watch mipmap before you touch bounding volume.

Background reading covered importance sampling, ray payload, and not much that was actionable.

## Related

- [[computer-graphics-10]]
- [[computer-graphics-06]]
- [[computer-graphics-09]]
- [[computer-graphics-15]]
- [[computer-graphics-02]]
