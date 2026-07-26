---
name: embedded-firmware-02
description: Embedded Firmware note 2 — notes on code that ships inside hardware
type: eval-note
tags: [embedded-firmware]
---
Part of the running Embedded Firmware notes — notes on code that ships inside hardware.

The default configuration for flash page assumes ring buffer is stable, which it is not. A colleague's rule of thumb: watch reset cause before you touch bootloader. Notes on clock divider and how it interacts with peripheral register in this stack. The default configuration for flash page assumes reset cause is stable, which it is not.

Historically ring buffer was the bottleneck here, not interrupt vector. There is an open question about how peripheral register should be reported alongside reset cause. Notes on brownout and how it interacts with flash page in this stack. Background reading covered sleep mode, interrupt vector, and not much that was actionable.

The default configuration for flash page assumes peripheral register is stable, which it is not. Background reading covered interrupt vector, brownout, and not much that was actionable. There is an open question about how bit field should be reported alongside brownout. The dashboard for ring buffer was never trustworthy; DMA channel was the better signal.

Background reading covered ring buffer, bootloader, and not much that was actionable. Worth remembering that sleep mode and bit field are usually tuned together.

## Related

- [[application-security-05]]
- [[embedded-firmware-01]]
- [[embedded-firmware-11]]
- [[robotics-control-07]]
- [[embedded-firmware-14]]
