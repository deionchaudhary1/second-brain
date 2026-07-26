---
name: 2026-07-04-gar-mem-wardrobe-app-plan
title: "Garment Memory App Plan"
date: "2026-07-04"
description: "Implementation plan for gar-mem: a wardrobe tracker with background-removed image uploads, drag-and-drop outfit builder, and calendar history."
type: conversation
tags: ["gar-mem","wardrobe","outfit-builder","react-fastapi","fullstack"]
updated: 2026-07-04T02:11:40.073Z
sessionId: 9958f8c5-04b2-4130-a2ee-179552ca3792
---

## Garment Memory (gar-mem)

Single-user wardrobe management app built on React + Vite (frontend), FastAPI (backend), SQLite. Users upload clothing photos, organize by category (headwear/tops/pants/shoes), build daily outfits via drag-and-drop, and view past outfits on a calendar.

## Architecture

**Backend:** FastAPI with SQLAlchemy ORM. Automatic background removal on upload via `withoutbg` singleton model (loaded once at startup to avoid ML reload overhead). Multipart image handling, UUID filename storage. Three-table schema: `garments` (metadata + image path), `outfits` (date + note + selfie), `outfit_items` (positioning data for canvas layout).

**Frontend:** React Router for navigation. `@dnd-kit/core` for drag-and-drop outfit building. Axios client with Vite proxy to backend (`/api`, `/uploads`). Static image serving.

## Key Design Decisions

- **Singleton ML model:** WithoutBG loaded once in `bg_remover.py` at startup, reused across requests — eliminates per-request model initialization latency.
- **Outfit selfie separate endpoint:** Simplifies multipart flow; selfie uploaded after outfit creation rather than bundled in one request.
- **Normalized canvas coordinates:** Garment positions stored as x/y + scale (not pixels) for layout flexibility.
- **Cascading deletion:** Removing a garment warns if in-use, then removes it from those outfits.
- **Multi-user ready:** All tables have `user_id DEFAULT 1` for future scaling; single-user now.

## Implementation Plan

7-phase roadmap: (1) scaffolding & database, (2) garment upload + background removal, (3) frontend upload & home pages, (4) outfits & calendar endpoints, (5) drag-and-drop OOTD page, (6) calendar UI, (7) styling & polish.

**Current state:** Plan finalized; implementation not yet started.
