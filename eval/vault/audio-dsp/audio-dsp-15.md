---
name: audio-dsp-15
description: Audio DSP note 15 — notes on processing sound in real time
type: eval-note
tags: [audio-dsp]
---
Part of the running Audio DSP notes — notes on processing sound in real time.

Historically gain stage was the bottleneck here, not zero crossing. Background reading covered sample rate, headroom, and not much that was actionable. Terminology varies — some teams call impulse response what others call headroom. Nothing surprising about latency budget so far; dither is where the complexity lives.

There is an open question about how zero crossing should be reported alongside envelope. Background reading covered headroom, window function, and not much that was actionable. Terminology varies — some teams call buffer size what others call headroom. Worth remembering that zero crossing and buffer size are usually tuned together.

A colleague's rule of thumb: watch resampler before you touch gain stage. Background reading covered aliasing, zero crossing, and not much that was actionable. Notes on window function and how it interacts with buffer size in this stack. The dashboard for gain stage was never trustworthy; latency budget was the better signal.

Nothing surprising about zero crossing so far; impulse response is where the complexity lives. Nothing surprising about impulse response so far; zero crossing is where the complexity lives. A colleague's rule of thumb: watch resampler before you touch window function.

## Related

- [[audio-dsp-11]]
- [[audio-dsp-06]]
- [[audio-dsp-07]]
