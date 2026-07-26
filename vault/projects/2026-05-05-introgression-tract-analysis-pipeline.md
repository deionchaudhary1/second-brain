---
name: 2026-05-05-introgression-tract-analysis-pipeline
title: "Neanderthal Introgression Analysis Pipeline Refactoring"
date: "2026-05-05"
description: "Debugged and refactored msprime population genetics simulation to correctly estimate Neanderthal admixture proportions and identify ancestrally-shared breakpoints."
type: conversation
tags: ["msprime","population-genetics","introgression","simulation","statistics"]
updated: 2026-07-15T01:16:17.089Z
sessionId: 36233330-7284-4198-983e-8e23fdb64d21
---

## Work
Debugged a multi-method simulation pipeline that detects Neanderthal introgression in modern humans by analyzing tract boundaries across sampled individuals. Fixed critical statistical and implementation bugs, then refactored the simulation loop structure.

**Major bug fixes:**
- Passing function objects instead of computed arrays to `total_bp()` — M1/M2/M3 tract calculations were failing
- Empty array shape inconsistency: `(0,)` vs `(0, 2)` causing downstream indexing errors
- **Pooling bug in M2 proportion calculation**: Old code computed `(sum across 50 individuals) / chromosome_length`, inflating estimates by ~50×. New code computes `mean of per-individual proportions`, giving statistically correct result (~2% matching simulation input)
- Variable naming errors in `aligned()` function and undefined `filtered` in some branches

**Performance improvements:**
- Replaced slow pandas while-loop with `.groupby().nunique()` in `shared()` function
- Identified redundant O(50) tree traversals in `getM2Tracts()` — each individual rescans all trees

**Structural refactoring:**
- Rewrote `sim_admix.py` and `sim_shared.py` to loop over window sizes only after simulating. Previously re-ran all 10 simulations per window size (~5-10× unnecessary computation).
- Now: simulate once, store results, iterate window sizes on stored `shared_df`/`bound_df`, accumulate alignment stats

## Key decisions
**Per-individual proportions over pooled.** Union of tracts across 50 individuals covers ~65% of chromosome by probability; averaging per-individual proportions (~2% each) gives the quantity of interest and enables standard deviation estimates across the sample.

**Window size only in `aligned()`.** Breakpoint "sharing" is exact in `shared()` (≥2 people at same position); window tolerance belongs only when checking alignment details. This separates concerns and avoids re-simulating.

## Current state
Pipeline now correctly computes mean introgressed proportion (~2%) with per-individual SD, identifies shared breakpoint positions across the sample, and for each window size tests whether people's boundaries align (suggesting ancestral inheritance). Bootstrap resampling provides uncertainty estimates. All three methods (M1/M2/M3) runnable; visualization functions in place for proportion estimates and breakpoint counts.
