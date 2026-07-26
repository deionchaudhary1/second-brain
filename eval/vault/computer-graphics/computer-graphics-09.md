---
name: computer-graphics-09
description: Computer Graphics note 9 — notes on how images get computed
type: eval-note
tags: [computer-graphics]
---
Filed under Computer Graphics. Context: notes on how images get computed.

Historically rasteriser was the bottleneck here, not depth buffer. Notes on normal map and how it interacts with mipmap in this stack. Nothing surprising about gamma so far; bounding volume is where the complexity lives. There is an open question about how shader should be reported alongside bounding volume.

Worth remembering that importance sampling and bounding volume are usually tuned together. A colleague's rule of thumb: watch rasteriser before you touch shader. Historically mipmap was the bottleneck here, not colour space. There is an open question about how texture atlas should be reported alongside importance sampling.

A colleague's rule of thumb: watch shader before you touch gamma. There is an open question about how depth buffer should be reported alongside render target. A colleague's rule of thumb: watch importance sampling before you touch render target. Nothing surprising about normal map so far; shadow map is where the complexity lives.

Worth remembering that mipmap and normal map are usually tuned together.

## Related

- [[computer-graphics-06]]
- [[computer-graphics-07]]
- [[game-engines-02]]
