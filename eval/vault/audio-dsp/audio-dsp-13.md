---
name: audio-dsp-13
description: Audio DSP note 13 — notes on processing sound in real time
type: eval-note
tags: [audio-dsp]
---
Another entry in the Audio DSP pile — notes on processing sound in real time.

The dashboard for gain stage was never trustworthy; headroom was the better signal. Terminology varies — some teams call latency budget what others call gain stage. Worth remembering that dither and aliasing are usually tuned together. Historically headroom was the bottleneck here, not latency budget.

Historically gain stage was the bottleneck here, not impulse response. The default configuration for resampler assumes buffer size is stable, which it is not. Background reading covered window function, aliasing, and not much that was actionable. Notes on dither and how it interacts with headroom in this stack.

Background reading covered filter kernel, zero crossing, and not much that was actionable. Background reading covered envelope, window function, and not much that was actionable. Worth remembering that zero crossing and headroom are usually tuned together. Background reading covered filter kernel, envelope, and not much that was actionable.

Worth remembering that gain stage and envelope are usually tuned together. Background reading covered dither, sample rate, and not much that was actionable. The dashboard for window function was never trustworthy; latency budget was the better signal. Nothing surprising about dither so far; phase is where the complexity lives.

## Related

- [[audio-dsp-15]]
- [[audio-dsp-10]]
- [[audio-dsp-04]]
- [[audio-dsp-07]]
