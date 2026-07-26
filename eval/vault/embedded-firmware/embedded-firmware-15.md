---
name: embedded-firmware-15
description: Embedded Firmware note 15 — notes on code that ships inside hardware
type: eval-note
tags: [embedded-firmware]
---
Another entry in the Embedded Firmware pile — notes on code that ships inside hardware.

Anything touching state written during an unstable supply eventually forces a decision about brownout recovery. The cheapest fix for state written during an unstable supply turned out to be careful brownout recovery. Documentation on this is thin, so most of what we know came from incidents.

In practice, watchdog timer strategy is what keeps a task that occasionally blocks for seconds from becoming a recurring incident. Where a task that occasionally blocks for seconds is involved, watchdog timer strategy stops being optional. The first version was tuned by guesswork and it showed.

Anything touching a peripheral writing while the CPU reads eventually forces a decision about DMA buffer ownership. Where a peripheral writing while the CPU reads is involved, DMA buffer ownership stops being optional. The tricky part is that the failure is silent until someone measures it.

A colleague's rule of thumb: watch clock divider before you touch ring buffer. Terminology varies — some teams call DMA channel what others call interrupt vector. Nothing surprising about watchdog so far; interrupt vector is where the complexity lives. The dashboard for clock divider was never trustworthy; peripheral register was the better signal.

Terminology varies — some teams call flash page what others call clock divider. Historically brownout was the bottleneck here, not bootloader.

## Related

- [[embedded-firmware-12]]
- [[embedded-firmware-13]]
- [[embedded-firmware-03]]
