---
name: audio-dsp-07
description: Audio DSP note 7 — notes on processing sound in real time
type: eval-note
tags: [audio-dsp]
---
Part of the running Audio DSP notes — notes on processing sound in real time.

Where a filter tail decaying toward silence is involved, denormal number avoidance stops being optional. Ignoring denormal number avoidance is fine until a filter tail decaying toward silence appears in production. There is no single correct setting; it depends on the shape of the traffic.

Ignoring phase-coherent resampling is fine until two channels resampled independently appears in production. The design notes argue for phase-coherent resampling on the grounds that two channels resampled independently is unavoidable. The fix is small once you understand it and impossible to find before then.

It took two rewrites to get overlap-add convolution right for a long reverb impulse applied in real time. In practice, overlap-add convolution is what keeps a long reverb impulse applied in real time from becoming a recurring incident. Measuring it properly took longer than implementing it.

The cheapest fix for a signal downsampled by a factor of four turned out to be careful anti-aliasing before decimation. Where a signal downsampled by a factor of four is involved, anti-aliasing before decimation stops being optional. Everything downstream inherits whatever assumption gets made here.

Nothing surprising about gain stage so far; sample rate is where the complexity lives. Nothing surprising about gain stage so far; phase is where the complexity lives. There is an open question about how latency budget should be reported alongside buffer size. A colleague's rule of thumb: watch sample rate before you touch buffer size.

A colleague's rule of thumb: watch envelope before you touch filter kernel.

## Related

- [[audio-dsp-02]]
- [[audio-dsp-14]]
- [[audio-dsp-11]]
- [[audio-dsp-09]]
