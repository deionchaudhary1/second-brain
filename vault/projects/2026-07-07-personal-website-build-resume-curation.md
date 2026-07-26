---
name: 2026-07-07-personal-website-build-resume-curation
title: "Personal Website and Resume Curation"
date: "2026-07-07"
description: "Built personal website MVP and curated four flagship projects for resume with grounded technical bullets."
type: conversation
tags: ["portfolio","resume","next.js","project-strategy"]
updated: 2026-07-07T19:51:08.600Z
sessionId: a467fbff-fca5-455a-8d6c-e6558d448760
---

**Built personal-website-2 from plan (plans/INITIAL.md)**

Implemented MVP using Next.js: Home (bio + GitHub/LinkedIn/Resume links + featured-projects preview), Projects (2-col card grid), Reading ("Currently Reading" / "Have Read" lists), and Blog (MDX posts with syntax highlighting via sugar-high). Design system: Newsreader serif, warm off-white paper / near-black ink / pine-green accent, narrow centered column, light theme only. All pages prerendered statically; visually verified on desktop and iPhone-size viewports. Fixed issues during verification: doubled line-spacing in code blocks (sugar-high already emits newlines), nested links in project cards, nav overflow on narrow phones.

**Resume project curation**

Identified four resume projects with reasoned ranking:
1. **Second Brain** — most differentiated (MCP tool server, token-cost reduction via semantic search + graph expansion)
2. **Financial AI Assistant** — agent-design insight (Reflexion-style self-critique, learns from past outcomes)
3. **Job Runner** — distributed systems + scheduling (balances AI-only perception)
4. **Garment Memory** — full-stack multi-user app (image pipeline, auth, migrations)

Left off: personal-website (portfolio container, not bullet), CRUD apps (resulty, to-do lists), demos (moodboard, learning-agents). Intentionally dropped invented metrics—every claim is code-verifiable.

**Generated resume bullets** in LaTeX format grounded in actual architecture. Flagged measurement gaps: second-brain needs concrete token-savings ratio ("70k → X tokens"), job-runner needs fleet size ("across N machines") to strengthen claims.

**Next:** Replace placeholder projects in content/projects.json with these four; polish READMEs and add demos (deployed link or GIF); measure second-brain token savings empirically before deployment.
