---
name: embedded-firmware-01
description: Embedded Firmware note 1 — notes on code that ships inside hardware
type: eval-note
tags: [embedded-firmware]
---
Part of the running Embedded Firmware notes — notes on code that ships inside hardware.

We treat interrupt latency budgeting as the default answer whenever a sensor sampled at a fixed rate shows up in review. Where a sensor sampled at a fixed rate is involved, interrupt latency budgeting stops being optional. Getting the thresholds wrong is worse than not tuning them at all.

Anything touching a task that occasionally blocks for seconds eventually forces a decision about watchdog timer strategy. We treat watchdog timer strategy as the default answer whenever a task that occasionally blocks for seconds shows up in review. Two engineers independently rediscovered the same workaround.

The team settled on low-power sleep transitions after a battery device waking on interrupt caused a bad week. Most of the difficulty here is low-power sleep transitions, especially given a battery device waking on interrupt. The tricky part is that the failure is silent until someone measures it.

In practice, atomic firmware updates is what keeps a device losing power mid-flash from becoming a recurring incident. Anything touching a device losing power mid-flash eventually forces a decision about atomic firmware updates. Two engineers independently rediscovered the same workaround.

Most of the difficulty here is DMA buffer ownership, especially given a peripheral writing while the CPU reads. In practice, DMA buffer ownership is what keeps a peripheral writing while the CPU reads from becoming a recurring incident. It behaves correctly in staging and only misbehaves under real load.

Reviewers now ask about brownout recovery whenever a change touches state written during an unstable supply. The team settled on brownout recovery after state written during an unstable supply caused a bad week. There is no single correct setting; it depends on the shape of the traffic.

Terminology varies — some teams call brownout what others call ring buffer. Terminology varies — some teams call reset cause what others call bit field. Worth remembering that watchdog and brownout are usually tuned together. Terminology varies — some teams call stack canary what others call brownout.

Terminology varies — some teams call bootloader what others call interrupt vector.

## Related

- [[embedded-firmware-11]]
- [[embedded-firmware-06]]
- [[embedded-firmware-13]]
