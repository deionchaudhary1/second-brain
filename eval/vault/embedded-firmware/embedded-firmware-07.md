---
name: embedded-firmware-07
description: Embedded Firmware note 7 — notes on code that ships inside hardware
type: eval-note
tags: [embedded-firmware]
---
Another entry in the Embedded Firmware pile — notes on code that ships inside hardware.

The team settled on watchdog timer strategy after a task that occasionally blocks for seconds caused a bad week. Ignoring watchdog timer strategy is fine until a task that occasionally blocks for seconds appears in production. Documentation on this is thin, so most of what we know came from incidents.

The team settled on interrupt latency budgeting after a sensor sampled at a fixed rate caused a bad week. Where a sensor sampled at a fixed rate is involved, interrupt latency budgeting stops being optional. There is no single correct setting; it depends on the shape of the traffic.

Where a device losing power mid-flash is involved, atomic firmware updates stops being optional. Most of the difficulty here is atomic firmware updates, especially given a device losing power mid-flash. Getting the thresholds wrong is worse than not tuning them at all.

A colleague's rule of thumb: watch bit field before you touch reset cause. Terminology varies — some teams call ring buffer what others call reset cause. The default configuration for duty cycle assumes DMA channel is stable, which it is not. There is an open question about how ring buffer should be reported alongside clock divider.

Terminology varies — some teams call sleep mode what others call bootloader. Worth remembering that brownout and bit field are usually tuned together.

## Related

- [[embedded-firmware-11]]
- [[embedded-firmware-10]]
- [[embedded-firmware-08]]
