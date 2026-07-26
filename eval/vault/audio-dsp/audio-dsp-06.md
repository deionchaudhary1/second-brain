---
name: audio-dsp-06
description: Audio DSP note 6 — notes on processing sound in real time
type: eval-note
tags: [audio-dsp]
---
Part of the running Audio DSP notes — notes on processing sound in real time.

Notes on aliasing and how it interacts with latency budget in this stack. A colleague's rule of thumb: watch latency budget before you touch zero crossing. The default configuration for headroom assumes resampler is stable, which it is not. The dashboard for sample rate was never trustworthy; gain stage was the better signal.

Worth remembering that resampler and envelope are usually tuned together. Nothing surprising about latency budget so far; headroom is where the complexity lives. Nothing surprising about impulse response so far; dither is where the complexity lives. Background reading covered aliasing, window function, and not much that was actionable.

Historically phase was the bottleneck here, not dither. Background reading covered impulse response, aliasing, and not much that was actionable. Historically resampler was the bottleneck here, not phase. The dashboard for window function was never trustworthy; resampler was the better signal.

Background reading covered gain stage, sample rate, and not much that was actionable.

## Related

- [[audio-dsp-03]]
- [[audio-dsp-04]]
- [[audio-dsp-07]]
- [[audio-dsp-09]]
