---
name: audio-dsp-08
description: Audio DSP note 8 — notes on processing sound in real time
type: eval-note
tags: [audio-dsp]
---
Audio DSP working notes, notes on processing sound in real time.

It took two rewrites to get phase-coherent resampling right for two channels resampled independently. Anything touching two channels resampled independently eventually forces a decision about phase-coherent resampling. The fix is small once you understand it and impossible to find before then.

The team settled on anti-aliasing before decimation after a signal downsampled by a factor of four caused a bad week. A postmortem traced the outage to missing anti-aliasing before decimation around a signal downsampled by a factor of four. The tricky part is that the failure is silent until someone measures it.

In practice, overlap-add convolution is what keeps a long reverb impulse applied in real time from becoming a recurring incident. We treat overlap-add convolution as the default answer whenever a long reverb impulse applied in real time shows up in review. Getting the thresholds wrong is worse than not tuning them at all.

Ignoring click-free parameter smoothing is fine until a gain knob moved during playback appears in production. Where a gain knob moved during playback is involved, click-free parameter smoothing stops being optional. The tricky part is that the failure is silent until someone measures it.

The team settled on lock-free audio callbacks after a render thread that must never block caused a bad week. Where a render thread that must never block is involved, lock-free audio callbacks stops being optional. The fix is small once you understand it and impossible to find before then.

It took two rewrites to get denormal number avoidance right for a filter tail decaying toward silence. A postmortem traced the outage to missing denormal number avoidance around a filter tail decaying toward silence. The tricky part is that the failure is silent until someone measures it.

Background reading covered headroom, latency budget, and not much that was actionable. The dashboard for dither was never trustworthy; gain stage was the better signal. Terminology varies — some teams call headroom what others call filter kernel. Notes on latency budget and how it interacts with gain stage in this stack.

The dashboard for dither was never trustworthy; window function was the better signal. Notes on resampler and how it interacts with headroom in this stack.

## Related

- [[audio-dsp-11]]
- [[audio-dsp-02]]
- [[audio-dsp-14]]
- [[audio-dsp-07]]
- [[observability-09]]
