---
name: 2026-07-07-summer-2027-internship-recruiting-push
title: "Summer Internship Recruiting Plan"
date: "2026-07-07"
description: "Two-project summer plan (eval harness + distillation fine-tune) to fill portfolio gaps before Summer 2027 internship applications open in August."
type: conversation
tags: ["internship","recruiting","summer-plan","portfolio","second-brain","ml-training"]
updated: 2026-07-08T06:09:55.478Z
sessionId: 27663760-1801-4513-bcca-f79ecd72a8bc
---

## Priority projects for internship readiness

**Identified gaps:** nothing deployed, no ML training/evaluation rigor, all solo code. Of 5 mitigation ideas, selected top 2:

1. **Retrieval eval harness for [[second-brain]]** (1 week) — Generate synthetic notes with known structure, measure recall@k of graph retrieval vs. pure vector search and full-vault baseline. Fills evaluation-rigor gap; teaches IR methodology; gives second-brain resume claims real numbers.

2. **Distill-and-fine-tune** (3–4 weeks) — Fine-tune a small model (Qwen 0.5B/1.5B with LoRA) on personal-assistant's task parsing, measured against 8B teacher. Fills ML training gap and adds quantitative evaluation. Retroactively strengthens existing resume.

**Why this order:** eval harness first teaches ground-truth design and baseline construction discipline needed for honest measurement in the fine-tune project.

## Prerequisite skills

**For eval harness:** IR evaluation concepts (recall@k, MRR, precision@k), fair baseline construction, ground-truth design. Conceptual ~1 week; technical machinery is Node/SQLite already known.

**For fine-tune:** PyTorch basics (tensors, autograd, training loop), transformer literacy, Hugging Face stack (transformers/datasets/peft), LoRA concepts, proper train/val/test splits, checkpoint discipline on rented GPUs. Realistic 3–4 weeks including hands-on Colab fine-tune before touching real project.

## Timeline (7 weeks: Jul 7–Aug 26)

- **Weeks 1–2:** DSA daily starts (NeetCode 150 by pattern, 1–2 problems/day); build eval harness; update resume with numbers.
- **Weeks 3–5:** DSA continues; fine-tune project; applications open Aug → start submitting with updated resume.
- **Weeks 6–7:** DSA shifts to timed mocks; finish fine-tune write-up; 2–3 hours DSA + 3–4 hours projects daily.

**Critical insight:** applications for Summer 2027 open in late July–August on rolling basis. Portfolio only matters if you pass DSA interviews; shipping projects with results before applications open ensures numbers are on the resume you actually submit.

## Related notes
- [[plans/AI-PROJECT-BEFORE.md]] — full prerequisite breakdown
- [[plans/SUMMER-PLAN.md]] — week-by-week calendar with 4 priorities (DSA, projects, engineering habits, recruiting logistics)
