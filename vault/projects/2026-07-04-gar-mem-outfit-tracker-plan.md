---
name: 2026-07-04-gar-mem-outfit-tracker-plan
title: "Gar-Mem Implementation Plan"
date: "2026-07-04"
description: "Seven-phase implementation plan for a clothing catalog and outfit-of-the-day tracker with calendar view."
type: conversation
tags: ["outfit-tracker","wardrobe-management","full-stack","planning"]
updated: 2026-07-04T02:11:09.609Z
sessionId: e04336e8-03c3-4ff5-b84c-156a3ccf4a9c
---

**gar-mem**: a clothing and outfit management application.

## Feature Set
- **Garment upload**: categorize images (headwear, tops, pants, shoes) via background removal (`main.py`)
- **OOTD builder**: drag-and-drop interface to compose daily outfits
- **Outfit logging**: attach selfies and written notes per outfit
- **Closet view**: home/history page displaying all garments grouped by category
- **Calendar**: weekly/monthly grid showing past outfits with click-to-detail

## Implementation Plan (7 Phases)
1. Scaffolding: FastAPI + SQLite schema + React structure
2. Garment CRUD: background-removal integration + upload endpoints
3. Upload & home frontend: category picker, closet grid
4. Outfit CRUD & calendar queries: outfit positions, selfie upload
5. OOTD UI: drag-and-drop builder (@dnd-kit/core)
6. Calendar frontend: monthly grid, outfit details modal
7. Polish: styling, loading states, error handling

## Key Decisions
- **Singleton model loading**: `WithoutBG` loads once, not per-upload (avoids repeated compute)
- **User future-proofing**: all tables include `user_id DEFAULT 1`, allowing auth addition without schema migration
- **Position storage**: normalized coordinates for drag positions enable outfit reconstruction across views
- **Payload simplification**: selfie upload separated from outfit creation (cleaner API)

## Tech Stack
FastAPI (Python) | React | SQLite | [[background-removal-integration]] | @dnd-kit/core
