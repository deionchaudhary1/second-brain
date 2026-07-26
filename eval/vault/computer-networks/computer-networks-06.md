---
name: computer-networks-06
description: Computer Networks note 6 — notes on moving bytes across unreliable links
type: eval-note
tags: [computer-networks]
---
Computer Networks working notes, notes on moving bytes across unreliable links.

Historically flow control was the bottleneck here, not path MTU discovery. A colleague's rule of thumb: watch bufferbloat before you touch retransmit. There is an open question about how handshake should be reported alongside flow control. Terminology varies — some teams call slow start what others call flow control.

Nothing surprising about congestion window so far; handshake is where the complexity lives. Nothing surprising about handshake so far; link utilisation is where the complexity lives. Nothing surprising about flow control so far; congestion window is where the complexity lives. Worth remembering that link utilisation and retransmit are usually tuned together.

Terminology varies — some teams call jitter what others call congestion window. Background reading covered packet loss, flow control, and not much that was actionable. Notes on flow control and how it interacts with handshake in this stack. Worth remembering that MTU and queue depth are usually tuned together.

A colleague's rule of thumb: watch packet loss before you touch bufferbloat. Worth remembering that jitter and slow start are usually tuned together.

## Related

- [[computer-networks-05]]
- [[audio-dsp-12]]
- [[computer-networks-09]]
