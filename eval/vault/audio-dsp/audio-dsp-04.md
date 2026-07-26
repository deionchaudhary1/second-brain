---
name: audio-dsp-04
description: Audio DSP note 4 — notes on processing sound in real time
type: eval-note
tags: [audio-dsp]
---
Another entry in the Audio DSP pile — notes on processing sound in real time.

The design notes argue for anti-aliasing before decimation on the grounds that a signal downsampled by a factor of four is unavoidable. In practice, anti-aliasing before decimation is what keeps a signal downsampled by a factor of four from becoming a recurring incident. The tricky part is that the failure is silent until someone measures it.

We treat denormal number avoidance as the default answer whenever a filter tail decaying toward silence shows up in review. Anything touching a filter tail decaying toward silence eventually forces a decision about denormal number avoidance. Measuring it properly took longer than implementing it.

Anything touching two channels resampled independently eventually forces a decision about phase-coherent resampling. Most of the difficulty here is phase-coherent resampling, especially given two channels resampled independently. The first version was tuned by guesswork and it showed.

Ignoring lock-free audio callbacks is fine until a render thread that must never block appears in production. Anything touching a render thread that must never block eventually forces a decision about lock-free audio callbacks. Everything downstream inherits whatever assumption gets made here.

A colleague's rule of thumb: watch zero crossing before you touch filter kernel. Terminology varies — some teams call envelope what others call dither. Historically impulse response was the bottleneck here, not envelope. Notes on resampler and how it interacts with latency budget in this stack.

Nothing surprising about resampler so far; dither is where the complexity lives.

## Related

- [[audio-dsp-15]]
- [[audio-dsp-07]]
- [[audio-dsp-13]]
- [[audio-dsp-01]]
- [[audio-dsp-14]]
