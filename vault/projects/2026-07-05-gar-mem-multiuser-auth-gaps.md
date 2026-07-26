---
name: 2026-07-05-gar-mem-multiuser-auth-gaps
title: "Gar-Mem Multiuser Auth Gaps Review"
date: "2026-07-05"
description: "Review of gar-mem's multi-user implementation plan, with key findings on ownership/authZ gaps and validated staging sequence."
type: conversation
tags: ["gar-mem","multi-user","auth","authorization","plan-review"]
updated: 2026-07-05T18:47:45.905Z
sessionId: eefbb102-9c75-471f-b6da-b72fb115b9dc
---

## Context
Reviewed `plans/SOCIAL.md` for gar-mem (gardrobe/outfit management app), which outlines phased rollout: auth+ownership → Postgres migration → social features.

## Key Finding: Authz Bypass Bigger Than Plan States
The plan says to "replace hardcoded `user_id=1` scattered through routers." Actually, `user_id=1` is **not** scattered as router literals — it's a single SQLAlchemy column default in `models.py` (lines 21, 36, 54). But this understates the real problem:

All `list_*`, `get_*`, and `delete_*` endpoints have **zero ownership filtering** — any client reads/modifies/deletes any user's data today. The actual stage-1 work is:
1. Drop `default=1` on the three model columns
2. Explicitly set `user_id=current_user.id` at the two `create_*` call sites
3. **Add ownership checks to all read/write endpoints** (bigger than plan implies)

## Plan Validation
Verified factual claims against codebase — all accurate:
- No auth system (no JWT, session, login code)
- SQLite backend, no Postgres yet
- Local disk uploads (no S3)
- FastAPI + SQLAlchemy + Pydantic assumed structure confirmed

The **staging sequence is correct**: security-critical auth first, infra migration before concurrent load, social features last (purely additive, non-blocking).

## Cleanup
Fixed text corruption in the file (mid-word truncations like "cookieusers or", "/:usernameD"), folded in the authZ correction.

## Next: Stage 1 Scope
Auth + ownership work is narrower (two call sites) but with broader filtering coverage (all endpoints).
