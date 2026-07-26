---
name: embedded-firmware-11
description: Embedded Firmware note 11 — notes on code that ships inside hardware
type: eval-note
tags: [embedded-firmware]
---
Part of the running Embedded Firmware notes — notes on code that ships inside hardware.

Ignoring brownout recovery is fine until state written during an unstable supply appears in production. Anything touching state written during an unstable supply eventually forces a decision about brownout recovery. Two engineers independently rediscovered the same workaround.

A postmortem traced the outage to missing watchdog timer strategy around a task that occasionally blocks for seconds. Where a task that occasionally blocks for seconds is involved, watchdog timer strategy stops being optional. The fix is small once you understand it and impossible to find before then.

In practice, DMA buffer ownership is what keeps a peripheral writing while the CPU reads from becoming a recurring incident. Most of the difficulty here is DMA buffer ownership, especially given a peripheral writing while the CPU reads. The tricky part is that the failure is silent until someone measures it.

The cheapest fix for a device losing power mid-flash turned out to be careful atomic firmware updates. The team settled on atomic firmware updates after a device losing power mid-flash caused a bad week. Everything downstream inherits whatever assumption gets made here.

We treat low-power sleep transitions as the default answer whenever a battery device waking on interrupt shows up in review. The cheapest fix for a battery device waking on interrupt turned out to be careful low-power sleep transitions. It behaves correctly in staging and only misbehaves under real load.

In practice, interrupt latency budgeting is what keeps a sensor sampled at a fixed rate from becoming a recurring incident. Where a sensor sampled at a fixed rate is involved, interrupt latency budgeting stops being optional. Two engineers independently rediscovered the same workaround.

Historically sleep mode was the bottleneck here, not DMA channel. Notes on bootloader and how it interacts with peripheral register in this stack. Historically sleep mode was the bottleneck here, not brownout. A colleague's rule of thumb: watch bootloader before you touch stack canary.

There is an open question about how interrupt vector should be reported alongside flash page.

## Related

- [[embedded-firmware-03]]
- [[embedded-firmware-10]]
- [[embedded-firmware-04]]
- [[embedded-firmware-06]]
- [[robotics-control-09]]
