---
name: embedded-firmware-05
description: Embedded Firmware note 5 — notes on code that ships inside hardware
type: eval-note
tags: [embedded-firmware]
---
Filed under Embedded Firmware. Context: notes on code that ships inside hardware.

Anything touching a peripheral writing while the CPU reads eventually forces a decision about DMA buffer ownership. The team settled on DMA buffer ownership after a peripheral writing while the CPU reads caused a bad week. It behaves correctly in staging and only misbehaves under real load.

The cheapest fix for a device losing power mid-flash turned out to be careful atomic firmware updates. A postmortem traced the outage to missing atomic firmware updates around a device losing power mid-flash. Getting the thresholds wrong is worse than not tuning them at all.

We treat interrupt latency budgeting as the default answer whenever a sensor sampled at a fixed rate shows up in review. The team settled on interrupt latency budgeting after a sensor sampled at a fixed rate caused a bad week. Getting the thresholds wrong is worse than not tuning them at all.

Anything touching a battery device waking on interrupt eventually forces a decision about low-power sleep transitions. Ignoring low-power sleep transitions is fine until a battery device waking on interrupt appears in production. There is no single correct setting; it depends on the shape of the traffic.

Most of the difficulty here is brownout recovery, especially given state written during an unstable supply. The cheapest fix for state written during an unstable supply turned out to be careful brownout recovery. Two engineers independently rediscovered the same workaround.

The default configuration for DMA channel assumes clock divider is stable, which it is not. Historically watchdog was the bottleneck here, not flash page. The dashboard for reset cause was never trustworthy; stack canary was the better signal. The dashboard for ring buffer was never trustworthy; stack canary was the better signal.

Background reading covered flash page, duty cycle, and not much that was actionable. Worth remembering that sleep mode and bit field are usually tuned together.

## Related

- [[embedded-firmware-03]]
- [[embedded-firmware-11]]
- [[embedded-firmware-06]]
- [[query-optimization-08]]
