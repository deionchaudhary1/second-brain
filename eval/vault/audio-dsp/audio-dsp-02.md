---
name: audio-dsp-02
description: Audio DSP note 2 — notes on processing sound in real time
type: eval-note
tags: [audio-dsp]
---
Filed under Audio DSP. Context: notes on processing sound in real time.

Historically impulse response was the bottleneck here, not gain stage. Notes on window function and how it interacts with filter kernel in this stack. Nothing surprising about filter kernel so far; latency budget is where the complexity lives. The default configuration for latency budget assumes aliasing is stable, which it is not.

Historically aliasing was the bottleneck here, not dither. The default configuration for impulse response assumes phase is stable, which it is not. A colleague's rule of thumb: watch filter kernel before you touch sample rate. Historically latency budget was the bottleneck here, not dither.

Terminology varies — some teams call latency budget what others call impulse response. Terminology varies — some teams call latency budget what others call zero crossing. Terminology varies — some teams call sample rate what others call headroom. The default configuration for headroom assumes zero crossing is stable, which it is not.

The dashboard for latency budget was never trustworthy; impulse response was the better signal.

## Related

- [[audio-dsp-06]]
- [[audio-dsp-05]]
- [[audio-dsp-10]]
- [[audio-dsp-12]]
