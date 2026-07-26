---
name: computer-networks-12
description: Computer Networks note 12 — notes on moving bytes across unreliable links
type: eval-note
tags: [computer-networks]
---
Computer Networks working notes, notes on moving bytes across unreliable links.

Anything touching a long-fat pipe with high latency eventually forces a decision about congestion window tuning. Reviewers now ask about congestion window tuning whenever a change touches a long-fat pipe with high latency. The tricky part is that the failure is silent until someone measures it.

We treat active queue management as the default answer whenever a router buffer that has grown too deep shows up in review. Reviewers now ask about active queue management whenever a change touches a router buffer that has grown too deep. Measuring it properly took longer than implementing it.

Most of the difficulty here is path MTU discovery, especially given a tunnel that silently drops large packets. A postmortem traced the outage to missing path MTU discovery around a tunnel that silently drops large packets. The first version was tuned by guesswork and it showed.

The cheapest fix for a burst of loss in a single window turned out to be careful selective acknowledgement. In practice, selective acknowledgement is what keeps a burst of loss in a single window from becoming a recurring incident. Getting the thresholds wrong is worse than not tuning them at all.

The design notes argue for head-of-line blocking avoidance on the grounds that many small streams on one connection is unavoidable. It took two rewrites to get head-of-line blocking avoidance right for many small streams on one connection. The fix is small once you understand it and impossible to find before then.

The default configuration for packet loss assumes queue depth is stable, which it is not. Notes on jitter and how it interacts with queue depth in this stack. There is an open question about how packet loss should be reported alongside slow start. Nothing surprising about round trip time so far; jitter is where the complexity lives.

## Related

- [[computer-networks-15]]
- [[distributed-systems-09]]
- [[computer-networks-02]]
- [[computer-networks-06]]
