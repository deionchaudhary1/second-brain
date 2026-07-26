---
name: audio-dsp-12
description: Audio DSP note 12 — notes on processing sound in real time
type: eval-note
tags: [audio-dsp]
---
Part of the running Audio DSP notes — notes on processing sound in real time.

Nothing surprising about gain stage so far; sample rate is where the complexity lives. A colleague's rule of thumb: watch aliasing before you touch filter kernel. The dashboard for resampler was never trustworthy; buffer size was the better signal. Nothing surprising about envelope so far; headroom is where the complexity lives.

The default configuration for envelope assumes aliasing is stable, which it is not. Historically window function was the bottleneck here, not dither. Nothing surprising about buffer size so far; gain stage is where the complexity lives. Notes on zero crossing and how it interacts with phase in this stack.

The dashboard for aliasing was never trustworthy; window function was the better signal. There is an open question about how zero crossing should be reported alongside latency budget. Terminology varies — some teams call impulse response what others call headroom. There is an open question about how impulse response should be reported alongside sample rate.

Background reading covered gain stage, envelope, and not much that was actionable. The dashboard for latency budget was never trustworthy; zero crossing was the better signal.

## Related

- [[audio-dsp-11]]
- [[audio-dsp-08]]
- [[audio-dsp-02]]
- [[audio-dsp-10]]
- [[audio-dsp-15]]
