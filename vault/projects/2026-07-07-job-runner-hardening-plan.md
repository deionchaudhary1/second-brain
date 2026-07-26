---
name: 2026-07-07-job-runner-hardening-plan
title: "Job Runner Security Hardening Plan"
date: "2026-07-07"
description: "Security review and improvement plan for the job-runner WebSocket job-dispatch system."
type: conversation
tags: ["job-runner","security","websocket","authentication","architecture"]
updated: 2026-07-07T20:50:06.117Z
sessionId: 82426f91-70cc-44de-97e6-f3e7ba1e93ef
---

## Review findings

A security review of job-runner identified a **critical remote code execution vulnerability**: the WebSocket server (port 8765) has zero authentication, allowing anyone who can reach it to register as a worker or submit arbitrary shell commands executed on all connected machines. This is especially problematic given the README recommends exposing it over Tailscale — any device on the tailnet (or anyone who compromises one) gains RCE on all workers.

Secondary issues:
- **Documentation mismatches**: README refers to `worker/` and `dashboard/` directories that don't exist; the layout is flat. Following the README as written fails immediately.
- **Robustness gaps**: busy-loop polling for job dispatch (up to 1s latency), blocking event loop via synchronous `psutil.cpu_percent()`, missing timeout enforcement on workers, potential job loss if a worker disconnects mid-assignment.

## Hardening plan

Improvement plan written to `plans/HARDEN.md` prioritizes three groups of work:

1. **Shared-secret token authentication** — Server generates/reads a token; workers and dashboard must present it on register/submit. Blocks the RCE.
2. **README corrections** — Fix path references, clarify the flat layout, add a Security section documenting the token mechanism.
3. **Robustness improvements** — Non-blocking `psutil` calls (via executor), timeout clamp enforcement, event-driven job dispatch, job re-queue on worker disconnect.

## Current state

Planning stage. The critical path starts with token auth in `server.py::handle_connection` — all other fixes build on that foundation. No implementation yet.
