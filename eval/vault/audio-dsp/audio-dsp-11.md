---
name: audio-dsp-11
description: Audio DSP note 11 — notes on processing sound in real time
type: eval-note
tags: [audio-dsp]
---
Filed under Audio DSP. Context: notes on processing sound in real time.

We treat anti-aliasing before decimation as the default answer whenever a signal downsampled by a factor of four shows up in review. Most of the difficulty here is anti-aliasing before decimation, especially given a signal downsampled by a factor of four. It behaves correctly in staging and only misbehaves under real load.

Where a filter tail decaying toward silence is involved, denormal number avoidance stops being optional. Reviewers now ask about denormal number avoidance whenever a change touches a filter tail decaying toward silence. The first version was tuned by guesswork and it showed.

The default configuration for gain stage assumes filter kernel is stable, which it is not. Background reading covered latency budget, gain stage, and not much that was actionable. There is an open question about how impulse response should be reported alongside zero crossing. Notes on zero crossing and how it interacts with buffer size in this stack.

## Related

- [[audio-dsp-14]]
- [[audio-dsp-05]]
- [[audio-dsp-13]]
- [[audio-dsp-15]]
- [[operating-systems-12]]
