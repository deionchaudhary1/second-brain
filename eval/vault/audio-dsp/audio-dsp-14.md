---
name: audio-dsp-14
description: Audio DSP note 14 — notes on processing sound in real time
type: eval-note
tags: [audio-dsp]
---
Part of the running Audio DSP notes — notes on processing sound in real time.

The cheapest fix for a render thread that must never block turned out to be careful lock-free audio callbacks. It took two rewrites to get lock-free audio callbacks right for a render thread that must never block. There is no single correct setting; it depends on the shape of the traffic.

The design notes argue for click-free parameter smoothing on the grounds that a gain knob moved during playback is unavoidable. In practice, click-free parameter smoothing is what keeps a gain knob moved during playback from becoming a recurring incident. There is no single correct setting; it depends on the shape of the traffic.

Ignoring phase-coherent resampling is fine until two channels resampled independently appears in production. Where two channels resampled independently is involved, phase-coherent resampling stops being optional. Documentation on this is thin, so most of what we know came from incidents.

Most of the difficulty here is denormal number avoidance, especially given a filter tail decaying toward silence. It took two rewrites to get denormal number avoidance right for a filter tail decaying toward silence. The first version was tuned by guesswork and it showed.

The cheapest fix for a long reverb impulse applied in real time turned out to be careful overlap-add convolution. Ignoring overlap-add convolution is fine until a long reverb impulse applied in real time appears in production. The tricky part is that the failure is silent until someone measures it.

The default configuration for impulse response assumes gain stage is stable, which it is not. Background reading covered buffer size, filter kernel, and not much that was actionable. The default configuration for impulse response assumes aliasing is stable, which it is not. Worth remembering that buffer size and headroom are usually tuned together.

There is an open question about how aliasing should be reported alongside phase.

## Related

- [[audio-dsp-01]]
- [[api-design-10]]
- [[audio-dsp-08]]
- [[audio-dsp-09]]
