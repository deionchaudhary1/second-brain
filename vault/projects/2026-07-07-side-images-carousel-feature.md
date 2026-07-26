---
name: 2026-07-07-side-images-carousel-feature
title: "Animated Side Margin Images Feature"
date: "2026-07-07"
description: "Implemented animated side-margin image carousel for personal-website-2 that fades images in/out on a 5-second cycle."
type: conversation
tags: ["personal-website","react","animation","responsive-design"]
updated: 2026-07-11T16:46:57.514Z
sessionId: 785ee568-a48a-4247-9a42-ffd17601a520
---

## Feature: Animated Side Margin Images

Added flickering image carousel to personal-website-2 that displays images in left/right margins, swapping every 5 seconds with a 600ms fade transition.

### Implementation

**Content model:** Images stored as files in `public/side-images/` (scan-at-build-time pattern, parallel to blog posts). `lib/side-images.ts` scans the folder and returns list of image paths.

**Component:** `components/side-images.tsx` renders two fixed images (left/right margins), vertically centered. Animation loop holds each image for 5s, then fades out (600ms), swaps to next, fades back in. Left and right sides staggered to avoid simultaneous changes.

**Responsive/accessible:** Only renders at `xl` (≥1280px width) where margin space exists; hidden on smaller screens. Aria-hidden (decorative), respects `prefers-reduced-motion` (instant swap instead of fade).

### Key decisions

- Build-time folder scan (not runtime) — avoids dynamic overhead, forces explicit commits of new images
- 5s hold / 600ms fade — felt reasonable but user noted timing is not verified visually from CLI
- Images only on wide screens — prevents text overlap and layout shift on mobile
- Staggered sides — creates rhythm, avoids jarring simultaneous updates

### Outcome

Feature complete and production-build verified. Seeded three placeholder SVGs so feature is live immediately. Plans moved to `plans/SIDE_IMAGES.md`, summary to `history/2026-07-11-side-images.md`, both untracked from git but kept locally.

Code pushed to [personal-website-2](https://github.com/deionchaudhary1/personal-website-2) main branch.
