---
name: 2026-06-15-job-runner-server-path-fix
title: "Fixing Job Runner Server Path Error"
date: "2026-06-15"
description: "Fixed FileNotFoundError in job-runner server when os.chdir fallback path to ../dashboard didn't exist."
type: conversation
tags: ["python","debugging","server","paths"]
updated: 2026-06-15T21:07:20.616Z
sessionId: 80aa5e70-082c-4470-a898-3122c1db2bfc
---

## Problem
`server.py` line 187 crashed with `FileNotFoundError` when trying `os.chdir('../dashboard')` — a fallback path checked after the local `./dashboard/` directory wasn't found.

## Root cause
The code expected `index.html` to exist in either a `dashboard/` subdirectory or a `../dashboard` parent directory. In reality, `index.html` lived in the project root, so both lookups failed.

## Solution options
1. Create `dashboard/` subdirectory and move `index.html` into it (reorganizes files)
2. Change fallback to serve from project root (where `index.html` already is)

Chose option 2 to avoid unnecessary file reorganization. The conditional check for `./dashboard/` is preserved as the primary path, so if that subdirectory is created later, it'll still be preferred.

## Outcome
Replaced the fallback `os.chdir('../dashboard')` with `os.chdir(os.path.dirname(__file__))` to use the script's own directory (project root). Server now starts without error. The solution is pragmatic—accommodate the current structure rather than force it to match prescriptive expectations.
