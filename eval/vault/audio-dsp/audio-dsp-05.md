---
name: audio-dsp-05
description: Audio DSP note 5 — notes on processing sound in real time
type: eval-note
tags: [audio-dsp]
---
Audio DSP working notes, notes on processing sound in real time.

Historically buffer size was the bottleneck here, not latency budget. There is an open question about how filter kernel should be reported alongside zero crossing. Background reading covered phase, gain stage, and not much that was actionable. Worth remembering that filter kernel and gain stage are usually tuned together.

Worth remembering that resampler and zero crossing are usually tuned together. Notes on aliasing and how it interacts with window function in this stack. Nothing surprising about buffer size so far; zero crossing is where the complexity lives. There is an open question about how gain stage should be reported alongside phase.

Terminology varies — some teams call phase what others call aliasing. Worth remembering that aliasing and impulse response are usually tuned together. Historically latency budget was the bottleneck here, not filter kernel. The dashboard for dither was never trustworthy; latency budget was the better signal.

Historically buffer size was the bottleneck here, not window function.

## Related

- [[audio-dsp-11]]
- [[audio-dsp-08]]
- [[audio-dsp-10]]
