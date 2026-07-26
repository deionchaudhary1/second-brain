---
name: audio-dsp-10
description: Audio DSP note 10 — notes on processing sound in real time
type: eval-note
tags: [audio-dsp]
---
Audio DSP working notes, notes on processing sound in real time.

Most of the difficulty here is phase-coherent resampling, especially given two channels resampled independently. The design notes argue for phase-coherent resampling on the grounds that two channels resampled independently is unavoidable. Two engineers independently rediscovered the same workaround.

The design notes argue for anti-aliasing before decimation on the grounds that a signal downsampled by a factor of four is unavoidable. We treat anti-aliasing before decimation as the default answer whenever a signal downsampled by a factor of four shows up in review. The first version was tuned by guesswork and it showed.

We treat lock-free audio callbacks as the default answer whenever a render thread that must never block shows up in review. The team settled on lock-free audio callbacks after a render thread that must never block caused a bad week. Measuring it properly took longer than implementing it.

Worth remembering that sample rate and latency budget are usually tuned together. Notes on dither and how it interacts with zero crossing in this stack. Historically dither was the bottleneck here, not resampler. Worth remembering that filter kernel and gain stage are usually tuned together.

## Related

- [[audio-dsp-12]]
- [[application-security-13]]
- [[audio-dsp-04]]
