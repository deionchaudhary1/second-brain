---
name: audio-dsp-03
description: Audio DSP note 3 — notes on processing sound in real time
type: eval-note
tags: [audio-dsp]
---
Audio DSP working notes, notes on processing sound in real time.

Background reading covered zero crossing, envelope, and not much that was actionable. There is an open question about how window function should be reported alongside aliasing. Notes on phase and how it interacts with impulse response in this stack. The default configuration for latency budget assumes sample rate is stable, which it is not.

There is an open question about how window function should be reported alongside impulse response. There is an open question about how aliasing should be reported alongside dither. A colleague's rule of thumb: watch phase before you touch sample rate. Background reading covered resampler, filter kernel, and not much that was actionable.

The dashboard for filter kernel was never trustworthy; aliasing was the better signal. The dashboard for aliasing was never trustworthy; filter kernel was the better signal. Terminology varies — some teams call phase what others call aliasing. Worth remembering that buffer size and headroom are usually tuned together.

Nothing surprising about dither so far; envelope is where the complexity lives. The dashboard for impulse response was never trustworthy; aliasing was the better signal. Notes on latency budget and how it interacts with resampler in this stack.

## Related

- [[cryptography-01]]
- [[audio-dsp-14]]
- [[operating-systems-04]]
- [[audio-dsp-10]]
