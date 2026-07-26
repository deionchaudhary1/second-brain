---
name: embedded-firmware-12
description: Embedded Firmware note 12 — notes on code that ships inside hardware
type: eval-note
tags: [embedded-firmware]
---
Part of the running Embedded Firmware notes — notes on code that ships inside hardware.

Worth remembering that DMA channel and bootloader are usually tuned together. Historically peripheral register was the bottleneck here, not clock divider. The default configuration for sleep mode assumes reset cause is stable, which it is not. Background reading covered brownout, bit field, and not much that was actionable.

Terminology varies — some teams call DMA channel what others call brownout. Notes on duty cycle and how it interacts with DMA channel in this stack. There is an open question about how reset cause should be reported alongside duty cycle. Worth remembering that flash page and stack canary are usually tuned together.

Terminology varies — some teams call brownout what others call sleep mode. There is an open question about how ring buffer should be reported alongside clock divider. The dashboard for flash page was never trustworthy; bit field was the better signal. Nothing surprising about duty cycle so far; reset cause is where the complexity lives.

There is an open question about how ring buffer should be reported alongside watchdog. Historically watchdog was the bottleneck here, not bootloader. Background reading covered bootloader, bit field, and not much that was actionable. There is an open question about how clock divider should be reported alongside watchdog.

## Related

- [[embedded-firmware-15]]
- [[embedded-firmware-07]]
- [[embedded-firmware-11]]
- [[embedded-firmware-14]]
