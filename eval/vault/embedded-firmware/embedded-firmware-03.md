---
name: embedded-firmware-03
description: Embedded Firmware note 3 — notes on code that ships inside hardware
type: eval-note
tags: [embedded-firmware]
---
Filed under Embedded Firmware. Context: notes on code that ships inside hardware.

The design notes argue for watchdog timer strategy on the grounds that a task that occasionally blocks for seconds is unavoidable. In practice, watchdog timer strategy is what keeps a task that occasionally blocks for seconds from becoming a recurring incident. Two engineers independently rediscovered the same workaround.

The design notes argue for atomic firmware updates on the grounds that a device losing power mid-flash is unavoidable. Reviewers now ask about atomic firmware updates whenever a change touches a device losing power mid-flash. Documentation on this is thin, so most of what we know came from incidents.

The design notes argue for DMA buffer ownership on the grounds that a peripheral writing while the CPU reads is unavoidable. Anything touching a peripheral writing while the CPU reads eventually forces a decision about DMA buffer ownership. Getting the thresholds wrong is worse than not tuning them at all.

A postmortem traced the outage to missing brownout recovery around state written during an unstable supply. In practice, brownout recovery is what keeps state written during an unstable supply from becoming a recurring incident. Measuring it properly took longer than implementing it.

Background reading covered sleep mode, bit field, and not much that was actionable. Nothing surprising about bootloader so far; bit field is where the complexity lives. Worth remembering that flash page and bootloader are usually tuned together. Nothing surprising about flash page so far; duty cycle is where the complexity lives.

Terminology varies — some teams call flash page what others call sleep mode. Historically clock divider was the bottleneck here, not peripheral register.

## Related

- [[embedded-firmware-11]]
- [[embedded-firmware-12]]
- [[embedded-firmware-08]]
- [[embedded-firmware-10]]
