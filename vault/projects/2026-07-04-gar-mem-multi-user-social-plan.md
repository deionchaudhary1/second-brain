---
name: 2026-07-04-gar-mem-multi-user-social-plan
title: "Gar-Mem Multi-User Social Architecture Plan"
date: "2026-07-04"
description: "Architecture plan for converting single-user OOTD/closet app into multi-user social platform with auth, follows, and feeds."
type: conversation
tags: ["gar-mem","multi-user","social","auth","postgres"]
updated: 2026-07-04T07:18:29.170Z
sessionId: d0eaea0e-0eae-4350-aa8c-c2be9fc91bc2
---

## Gar-Mem Multi-User Social Architecture

**Current state**: Single-user FastAPI + SQLite + React/Vite app with `user_id` hardcoded to `1` everywhere; no authentication, social graph, or feeds.

**Goal**: Convert into social OOTD/closet-sharing platform where users share closets and outfit-of-the-day posts within a social network.

### 6-Stage Plan

1. **Auth & identity** — User model (email, username, hashed password, avatar, bio), JWT session auth (fastapi-users or passlib/python-jose), login/signup UI, replace hardcoded `user_id=1` with authenticated user ID throughout.
2. **Privacy & ownership** — Add `is_public` visibility flag to Garment and Outfit; enforce ownership checks on all write endpoints (currently unprotected).
3. **Social graph** — Follow table (follower_id, followee_id), follow/unfollow endpoints, public user profiles at `/u/:username`.
4. **Feed** — Timeline aggregating public outfits from followed users, paginated by `created_at`. Optional: likes/comments.
5. **Storage & infra** — Migrate local disk uploads → S3/R2, SQLite → Postgres (single-writer lock becomes bottleneck), add Alembic for schema migrations.
6. **Frontend** — Profile pages, public feed/discovery, follow buttons, share toggles on outfit creation.

### Key Decision: Stage Order

Auth + ownership first (security foundation before social features). Postgres migration second (required for concurrent write load). Social graph + feed last (purely additive once foundation exists).

### Next Step

Decide whether to start with auth/ownership (stage 1) or address Postgres/hosting migration first.
