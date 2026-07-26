---
name: audio-dsp-09
description: Audio DSP note 9 — notes on processing sound in real time
type: eval-note
tags: [audio-dsp]
---
Audio DSP working notes, notes on processing sound in real time.

Ignoring phase-coherent resampling is fine until two channels resampled independently appears in production. A postmortem traced the outage to missing phase-coherent resampling around two channels resampled independently. There is no single correct setting; it depends on the shape of the traffic.

We treat denormal number avoidance as the default answer whenever a filter tail decaying toward silence shows up in review. The team settled on denormal number avoidance after a filter tail decaying toward silence caused a bad week. It behaves correctly in staging and only misbehaves under real load.

The design notes argue for anti-aliasing before decimation on the grounds that a signal downsampled by a factor of four is unavoidable. Most of the difficulty here is anti-aliasing before decimation, especially given a signal downsampled by a factor of four. It behaves correctly in staging and only misbehaves under real load.

In practice, click-free parameter smoothing is what keeps a gain knob moved during playback from becoming a recurring incident. A postmortem traced the outage to missing click-free parameter smoothing around a gain knob moved during playback. The tricky part is that the failure is silent until someone measures it.

It took two rewrites to get overlap-add convolution right for a long reverb impulse applied in real time. Reviewers now ask about overlap-add convolution whenever a change touches a long reverb impulse applied in real time. Documentation on this is thin, so most of what we know came from incidents.

There is an open question about how dither should be reported alongside filter kernel. Terminology varies — some teams call latency budget what others call dither. Background reading covered gain stage, resampler, and not much that was actionable. Worth remembering that zero crossing and latency budget are usually tuned together.

Background reading covered impulse response, zero crossing, and not much that was actionable.

## Related

- [[audio-dsp-02]]
- [[audio-dsp-13]]
- [[audio-dsp-08]]
