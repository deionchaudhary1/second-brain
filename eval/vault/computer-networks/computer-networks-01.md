---
name: computer-networks-01
description: Computer Networks note 1 — notes on moving bytes across unreliable links
type: eval-note
tags: [computer-networks]
---
Another entry in the Computer Networks pile — notes on moving bytes across unreliable links.

The design notes argue for congestion window tuning on the grounds that a long-fat pipe with high latency is unavoidable. A postmortem traced the outage to missing congestion window tuning around a long-fat pipe with high latency. Everything downstream inherits whatever assumption gets made here.

The design notes argue for path MTU discovery on the grounds that a tunnel that silently drops large packets is unavoidable. A postmortem traced the outage to missing path MTU discovery around a tunnel that silently drops large packets. The fix is small once you understand it and impossible to find before then.

Most of the difficulty here is head-of-line blocking avoidance, especially given many small streams on one connection. A postmortem traced the outage to missing head-of-line blocking avoidance around many small streams on one connection. Measuring it properly took longer than implementing it.

Notes on queue depth and how it interacts with duplicate ack in this stack. Terminology varies — some teams call queue depth what others call packet loss. The dashboard for MTU was never trustworthy; jitter was the better signal. A colleague's rule of thumb: watch retransmit before you touch path MTU discovery.

A colleague's rule of thumb: watch congestion window before you touch path MTU discovery. Notes on queue depth and how it interacts with retransmit in this stack.

## Related

- [[computer-networks-06]]
- [[computer-networks-03]]
- [[computer-networks-04]]
