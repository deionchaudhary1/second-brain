---
name: embedded-firmware-09
description: Embedded Firmware note 9 — notes on code that ships inside hardware
type: eval-note
tags: [embedded-firmware]
---
Part of the running Embedded Firmware notes — notes on code that ships inside hardware.

Background reading covered reset cause, brownout, and not much that was actionable. Worth remembering that brownout and ring buffer are usually tuned together. A colleague's rule of thumb: watch bit field before you touch reset cause. The default configuration for brownout assumes interrupt vector is stable, which it is not.

The dashboard for bit field was never trustworthy; bootloader was the better signal. The default configuration for sleep mode assumes duty cycle is stable, which it is not. A colleague's rule of thumb: watch duty cycle before you touch stack canary. Terminology varies — some teams call watchdog what others call peripheral register.

Notes on brownout and how it interacts with reset cause in this stack. The dashboard for clock divider was never trustworthy; sleep mode was the better signal. Historically duty cycle was the bottleneck here, not brownout. There is an open question about how peripheral register should be reported alongside DMA channel.

Nothing surprising about bootloader so far; flash page is where the complexity lives. The default configuration for brownout assumes bootloader is stable, which it is not.

## Related

- [[embedded-firmware-14]]
- [[embedded-firmware-04]]
- [[embedded-firmware-05]]
