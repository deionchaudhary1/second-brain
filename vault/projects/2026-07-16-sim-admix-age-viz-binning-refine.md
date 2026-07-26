---
name: 2026-07-16-sim-admix-age-viz-binning-refine
title: "Admixture Analysis Visualization Refinements"
date: "2026-07-16"
description: "Added breakpoint/tract visualizations to admixture analysis, refined binning strategy for large-scale data, reorganized output structure."
type: conversation
tags: ["visualization","binning","data-driven","matplotlib","simulation-analysis"]
updated: 2026-07-16T22:44:34.102Z
sessionId: 1a7d4e4c-05ec-4347-80ee-bb7440525255
---

## Work done

Enhanced `sim_admix_age.py` analysis plots for Neanderthal admixture simulation:

1. **New visualizations**: added grouped bar charts showing shared breakpoint proportion and 4-bar breakpoint-count breakdown (total/shared/ibd/ibs) per time period.
2. **Binning strategy**: implemented geometric (exponential-growth) binning for breakpoint-by-k and tract-length histograms, replacing fixed-width bins that didn't scale.
3. **Output reorganization**: created folder hierarchy (`per_cohort/{t}_years/`, `cross_cohort/`, `persistence/`) to reduce clutter from 21 flat files.
4. **Persistence graph fix**: restricted x-axis to `t ≤ anchor` (years-BP); later time points don't represent forward-in-time decay, so including them adds noise rather than signal.

## Key decisions

**Geometric binning** over fixed-width: right-skewed distributions (most breakpoints shared by few individuals, sparse high-k tail) benefit from adaptive resolution — fine bins where density is high, coarse where sparse. Started with 2x growth, refined to 1.3x for better granularity.

**Tract-length bin width**: tuned from 50,000bp (wrong scale for 650k–3M data range) to 30,000bp base with 1.3x growth, giving 8–14 bins across observed range with margin for estimation error. Avoids hardcoding scale assumptions; widths chosen empirically from actual max tract lengths at each time point.

**Persistence x-axis filter**: tracts fragment forward in time from admixture (~50kya) to present. Comparing an anchor cohort (t=20k) against a 40k-year-old sample (closer to admixture) doesn't show decay — it's incidental positional overlap in the wrong temporal direction. Restricting to `t ≤ anchor` enforces the forward-time assumption and removes that noise.

## State

All changes committed. Multi-angle code review in progress (8 finder agents): reuse/simplification/altitude/conventions reports received; waiting on correctness angles (line-by-line, removed-behavior, cross-file tracer, efficiency).
