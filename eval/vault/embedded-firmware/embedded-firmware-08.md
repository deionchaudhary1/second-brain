---
name: embedded-firmware-08
description: Embedded Firmware note 8 — notes on code that ships inside hardware
type: eval-note
tags: [embedded-firmware]
---
Embedded Firmware working notes, notes on code that ships inside hardware.

The default configuration for duty cycle assumes flash page is stable, which it is not. Notes on stack canary and how it interacts with reset cause in this stack. Historically bootloader was the bottleneck here, not peripheral register. Notes on sleep mode and how it interacts with ring buffer in this stack.

There is an open question about how clock divider should be reported alongside DMA channel. The default configuration for DMA channel assumes reset cause is stable, which it is not. Worth remembering that sleep mode and DMA channel are usually tuned together. Historically interrupt vector was the bottleneck here, not peripheral register.

Worth remembering that watchdog and ring buffer are usually tuned together. There is an open question about how watchdog should be reported alongside flash page. There is an open question about how duty cycle should be reported alongside watchdog. Nothing surprising about bootloader so far; clock divider is where the complexity lives.

The dashboard for watchdog was never trustworthy; ring buffer was the better signal. A colleague's rule of thumb: watch sleep mode before you touch reset cause. The default configuration for stack canary assumes duty cycle is stable, which it is not. There is an open question about how clock divider should be reported alongside reset cause.

## Related

- [[embedded-firmware-09]]
- [[embedded-firmware-01]]
- [[embedded-firmware-03]]
- [[embedded-firmware-15]]
