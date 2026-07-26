---
name: embedded-firmware-14
description: Embedded Firmware note 14 — notes on code that ships inside hardware
type: eval-note
tags: [embedded-firmware]
---
Another entry in the Embedded Firmware pile — notes on code that ships inside hardware.

The team settled on brownout recovery after state written during an unstable supply caused a bad week. Ignoring brownout recovery is fine until state written during an unstable supply appears in production. Documentation on this is thin, so most of what we know came from incidents.

In practice, watchdog timer strategy is what keeps a task that occasionally blocks for seconds from becoming a recurring incident. The design notes argue for watchdog timer strategy on the grounds that a task that occasionally blocks for seconds is unavoidable. It behaves correctly in staging and only misbehaves under real load.

Where a device losing power mid-flash is involved, atomic firmware updates stops being optional. Anything touching a device losing power mid-flash eventually forces a decision about atomic firmware updates. Measuring it properly took longer than implementing it.

The team settled on DMA buffer ownership after a peripheral writing while the CPU reads caused a bad week. Reviewers now ask about DMA buffer ownership whenever a change touches a peripheral writing while the CPU reads. The first version was tuned by guesswork and it showed.

Nothing surprising about brownout so far; DMA channel is where the complexity lives. Notes on clock divider and how it interacts with peripheral register in this stack. Terminology varies — some teams call stack canary what others call reset cause. Nothing surprising about stack canary so far; bootloader is where the complexity lives.

The default configuration for DMA channel assumes brownout is stable, which it is not. The default configuration for interrupt vector assumes bootloader is stable, which it is not.

## Related

- [[embedded-firmware-03]]
- [[embedded-firmware-13]]
- [[embedded-firmware-04]]
- [[embedded-firmware-01]]
