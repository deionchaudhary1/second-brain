---
name: 2026-07-04-gar-mem-wardrobe-tracker
title: "Gar-Mem Wardrobe Tracker Design"
date: "2026-07-04"
description: "Full-stack plan and initial design for gar-mem, a wardrobe and outfit tracker app with drag-and-drop composition."
type: conversation
tags: ["wardrobe","outfit-builder","fastapi","react"]
updated: 2026-07-04T07:23:11.552Z
sessionId: a097e3b9-cd7e-426a-9860-3394756e417c
---

Started implementation of **gar-mem** (Garment Memory), a single-user wardrobe and outfit tracker built on React + Vite (frontend), FastAPI (backend), and SQLite. Designed for [[multi-user]]-readiness via user_id defaults.

**Database & Architecture**
Three-table schema: `garments` (clothing with categories), `outfits` (daily snapshots + optional selfies), and `outfit_items` (canvas layout—positions, scales). Background removal (WithoutBG) happens server-side on upload; PNGs stored with UUID filenames in `backend/uploads/`.

**Key Design Decisions**
- **Singleton ML model**: Background remover loaded once at startup, avoiding per-request reload overhead
- **Drag-and-drop OOTD page**: Uses `@dnd-kit/core` to compose outfits; positions normalized (x/y, scale) and persisted in DB
- **Decoupled selfie upload**: Outfit created first, then selfie uploaded separately—simplifies multipart form handling
- **Image storage**: Local filesystem + DB paths, not embedded; scalable to cloud storage (S3, GCS) later
- **Cascading deletes**: Removing a garment warns if used in outfits, then removes it from those compositions

**Implementation Plan**
Three-phase rollout: (1) Project scaffolding (directories, npm/pip, models & schemas), (2) Backend garment upload with background removal, (3) Frontend upload + home pages. The transcript cuts off mid-Phase 3, so initial construction was just starting.

**Tech Stack**
Backend: FastAPI, SQLAlchemy, python-multipart, withoutbg, Pillow. Frontend: React Router, Axios. CORS enabled; `/uploads/` and `/api` proxied through Vite. Auth hardcoded (`user_id=1`) for now; adding login middleware enables [[multi-user]] later.
