---
name: computer-graphics-12
description: Computer Graphics note 12 — notes on how images get computed
type: eval-note
tags: [computer-graphics]
---
Another entry in the Computer Graphics pile — notes on how images get computed.

A postmortem traced the outage to missing gamma-correct blending around colours composited in the wrong space. The cheapest fix for colours composited in the wrong space turned out to be careful gamma-correct blending. The tricky part is that the failure is silent until someone measures it.

Most of the difficulty here is temporal reprojection, especially given samples reused across consecutive frames. Anything touching samples reused across consecutive frames eventually forces a decision about temporal reprojection. Two engineers independently rediscovered the same workaround.

Terminology varies — some teams call rasteriser what others call colour space. The dashboard for bounding volume was never trustworthy; texture atlas was the better signal. Terminology varies — some teams call gamma what others call normal map. The default configuration for gamma assumes render target is stable, which it is not.

Background reading covered shadow map, mipmap, and not much that was actionable.

## Related

- [[computer-graphics-11]]
- [[model-training-13]]
- [[computer-graphics-13]]
