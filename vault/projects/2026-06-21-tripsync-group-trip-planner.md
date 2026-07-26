---
name: 2026-06-21-tripsync-group-trip-planner
title: "TripSync Group Trip Planner Agent"
date: "2026-06-21"
description: "Building a group trip-planner agent using Browserbase/Stagehand research and Claude reasoning, from live form to HTML recommendations."
type: conversation
tags: ["browserbase","stagehand","llm-agents","hackathon","form-pipeline"]
updated: 2026-06-29T23:56:09.687Z
sessionId: a359a609-90e5-4d73-9834-d3c4308db0dd
---

Built TripSync, a group trip-planner agent for CalHacks AI Hackathon (24-hour solo, Browserbase sponsor track). Takes group preferences (budget, vibe, dates, must-haves) and recommends travel destinations with real flight/lodging prices and activities, scored against constraints.

**Incremental architecture:** Built 4 independent steps (brainstorm destinations via Claude, research flights/lodging/activities via Stagehand/Browserbase, score and rank, render HTML), tested each in isolation before wiring. Added Step 0 as separate Express + vanilla HTML/JS form letting group members submit preferences on phones during demo. Wired: form → aggregation step (Claude synthesizes multiple respondents into one `TripPreferences` object) → full pipeline.

**Key technical decisions:**
- Direct URL deep-links (Google Flights `?q=`, Booking.com search URLs) instead of fragile form-filling; added fallback chains (Google → Skyscanner, Wikivoyage for activities) for resilience to site changes.
- Claude tool-use (forced `submit_candidates`/`submit_scores` calls) for structured output reliability over freeform JSON.
- In-memory trip store, no database — hackathon scope doesn't require persistence.
- Vanilla HTML/JS frontend (speed over polish) with mobile-friendly chips/date pickers for on-stage phone submissions.

**Outcome:** Full pipeline verified end-to-end with real test data (3 respondents, mixed budgets/vibes) → triggered pipeline → ran ~4.5 min (3 destinations × 60-90s each with live Browserbase) → produced final scored HTML report with real prices. Git hygiene confirmed (secrets properly gitignored). Ready for live demo.

**Investigated but deferred:** Browserbase's `browse` CLI skills catalog has Google Flights skill using regex (0 LLM tokens) vs. our Stagehand `extract()` (~10k tokens/call). Side-by-side testing showed comparable results; skill's hardcoded protobuf encoding and US-domestic carrier allowlist are less robust than current natural-language deep-links, especially for worldwide destinations. Post-demo token optimization opportunity, not worth mid-hackathon refactor risk.
