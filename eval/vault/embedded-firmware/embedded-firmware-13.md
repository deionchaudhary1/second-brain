---
name: embedded-firmware-13
description: Embedded Firmware note 13 — notes on code that ships inside hardware
type: eval-note
tags: [embedded-firmware]
---
Filed under Embedded Firmware. Context: notes on code that ships inside hardware.

Anything touching a battery device waking on interrupt eventually forces a decision about low-power sleep transitions. The design notes argue for low-power sleep transitions on the grounds that a battery device waking on interrupt is unavoidable. There is no single correct setting; it depends on the shape of the traffic.

Reviewers now ask about atomic firmware updates whenever a change touches a device losing power mid-flash. Ignoring atomic firmware updates is fine until a device losing power mid-flash appears in production. The fix is small once you understand it and impossible to find before then.

The design notes argue for watchdog timer strategy on the grounds that a task that occasionally blocks for seconds is unavoidable. Anything touching a task that occasionally blocks for seconds eventually forces a decision about watchdog timer strategy. Measuring it properly took longer than implementing it.

Ignoring brownout recovery is fine until state written during an unstable supply appears in production. Most of the difficulty here is brownout recovery, especially given state written during an unstable supply. The fix is small once you understand it and impossible to find before then.

We treat DMA buffer ownership as the default answer whenever a peripheral writing while the CPU reads shows up in review. Anything touching a peripheral writing while the CPU reads eventually forces a decision about DMA buffer ownership. The tricky part is that the failure is silent until someone measures it.

The dashboard for ring buffer was never trustworthy; flash page was the better signal. A colleague's rule of thumb: watch reset cause before you touch bit field. Notes on ring buffer and how it interacts with duty cycle in this stack. Background reading covered watchdog, bootloader, and not much that was actionable.

## Related

- [[operating-systems-01]]
- [[embedded-firmware-12]]
- [[embedded-firmware-03]]
- [[embedded-firmware-02]]
