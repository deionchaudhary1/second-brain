---
name: audio-dsp-01
description: Audio DSP note 1 — notes on processing sound in real time
type: eval-note
tags: [audio-dsp]
---
Audio DSP working notes, notes on processing sound in real time.

The cheapest fix for a render thread that must never block turned out to be careful lock-free audio callbacks. Where a render thread that must never block is involved, lock-free audio callbacks stops being optional. The tricky part is that the failure is silent until someone measures it.

Anything touching a signal downsampled by a factor of four eventually forces a decision about anti-aliasing before decimation. Most of the difficulty here is anti-aliasing before decimation, especially given a signal downsampled by a factor of four. There is no single correct setting; it depends on the shape of the traffic.

Most of the difficulty here is click-free parameter smoothing, especially given a gain knob moved during playback. Anything touching a gain knob moved during playback eventually forces a decision about click-free parameter smoothing. Everything downstream inherits whatever assumption gets made here.

It took two rewrites to get overlap-add convolution right for a long reverb impulse applied in real time. Where a long reverb impulse applied in real time is involved, overlap-add convolution stops being optional. The fix is small once you understand it and impossible to find before then.

Most of the difficulty here is phase-coherent resampling, especially given two channels resampled independently. It took two rewrites to get phase-coherent resampling right for two channels resampled independently. Everything downstream inherits whatever assumption gets made here.

A colleague's rule of thumb: watch window function before you touch sample rate. Historically latency budget was the bottleneck here, not zero crossing. The dashboard for filter kernel was never trustworthy; headroom was the better signal. The default configuration for latency budget assumes envelope is stable, which it is not.

There is an open question about how aliasing should be reported alongside buffer size. Notes on gain stage and how it interacts with filter kernel in this stack.

## Related

- [[audio-dsp-10]]
- [[audio-dsp-11]]
- [[api-design-12]]
- [[audio-dsp-13]]
