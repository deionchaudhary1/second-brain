# Design Spec — Retrieval Eval Harness for second-brain

A benchmark measuring whether second-brain's graph-expanded retrieval actually beats simpler
alternatives, producing honest numbers for the resume. Prerequisite concepts:
`plans/AI-PROJECT-BEFORE.md` (§ #1).

> **Status (2026-07-25):** implemented. The original spec said "you are building this
> yourself"; Deion asked for it to be built directly, so the sections below are now a
> description of what exists in `eval/` rather than a to-do list. Deviations from the
> original spec are called out inline as **[revised]**.

## Goal statement (what the final README table claims)

> On a synthetic vault of N notes, graph retrieval achieves recall@budget of X% at a ~2k-token
> budget vs. Y% for pure vector search, using Z% fewer tokens than loading the full vault.

Three numbers, three baselines, one table. Everything below exists to make that table honest.

## What you're comparing (the three systems)

1. **Graph retrieval** — `retrieve()` as it exists (`src/retrieve.js`): vector seeds → 2-hop
   BFS → token-budget trim.
2. **Pure vector baseline** — same embeddings, same DB, but skip the BFS: take the top-k
   nearest notes until the same token budget is filled. (Implement by calling the vector
   search with a large k and trimming — do *not* write a separate embedding pipeline, or the
   comparison stops being apples-to-apples.)
3. **Full-vault baseline** — "load everything": recall is 100% by definition; its role is the
   token-cost denominator for the "Z% fewer tokens" claim.

**Blocking prerequisite:** `retrieve()` hardcodes `VAULT_DIR` while parameterizing `dbPath`
(see `second-brain/REVIEW.md` finding #7). Fix that first or the harness can't point at a test
vault. Also fix REVIEW finding #1 (stale-embedding on failed index) before trusting any run.

> **[revised]** Both are done. #1 was fixed in July 2026 (hash committed only after a
> successful embed). #7 is fixed by this work: `retrieve()` now takes `opts.vaultDir`, and a
> node whose file is missing from disk warns on stderr instead of silently returning empty
> content — an eval that silently scored empty notes would be worthless.

## Milestone 1 — Synthetic vault generator (the real intellectual work)

`eval/generate-vault.js` writes N markdown notes with **known** structure, from a fixed seed.

- **Design**: 20 topic clusters × 15 notes = 300 notes. Each note belongs to one topic.
  Wikilinks are mostly intra-cluster (3–5 links to same-topic notes) plus ~12% cross-cluster
  links so the graph isn't trivially separable.
- **Content**: each topic has its own vocabulary (domain terms, mechanisms, artifacts) and
  every note is ~200–320 words of template-composed prose over that vocabulary.
  **[revised]** Deterministic templates over an authored vocabulary bank, *not* LLM-generated.
  Reason: regenerating must be free, instant, and byte-identical for a given seed, and the
  generated vault gets committed either way. The cost is stated in the limitations section —
  template prose has lower lexical variety than real notes, which likely flatters both
  retrieval systems equally but is not guaranteed to.

### Ground truth — the rule, and why the original rule was wrong

**[revised — this is the substantive change to the spec.]** The original rule was: for a query
derived from note X, relevant = X plus its same-topic wikilink neighborhood. **That rule is
circular.** It defines the correct answer as "the link neighborhood," and graph retrieval is
the system that returns link neighborhoods. It would have scored the graph near 100% by
construction and told us nothing. Any interviewer who read the generator would spot it.

The rule actually used decouples relevance from the link graph:

> Each topic seeds 6 **concepts** (e.g. *"leader election during a network partition"*). Each
> concept is mentioned — in different words each time — by 4–7 notes in that topic, chosen at
> random **independently of the link graph**. A query paraphrases one concept, and its
> relevant set is exactly the notes that mention that concept.

So a relevant note may be a seed's link neighbor, or reachable only by content similarity, or
both — decided by the seed, not by the definition. Graph expansion still has a real mechanism
to exploit (concept mentions cluster inside a topic, and links are intra-topic-dense, so
neighbors are enriched for relevance) but it is no longer *given* the answer. Both systems can
in principle score anywhere from 0 to 100%.

- **Queries**: 120 (20 topics × 6 concepts) — above the ~100 minimum, since variance at 20
  queries would swamp real differences. Each query is composed from a **query template pool
  that shares no sentence templates with the note-body pool**, so no query is a verbatim
  substring of any note. Verbatim queries would test string matching, not retrieval.
- **[revised] LLM-assisted query generation was tried and rejected.** The spec suggested it
  ("this is where LLM-assisted query generation earns its keep"). Prompting local
  `llama3.1:8b` for paraphrases of each concept produced two failure modes that would have
  silently invalidated the ground truth: *drift* (asked for synonyms of "leader election" it
  returned "Token Ring Protocol" and "Distributed Lock Manager", which are different concepts)
  and *over-generalisation* (queries like "how do we ensure consistency across multiple nodes"
  match five of the six concepts in the topic, so the labelled relevant set would be wrong).
  Ground truth is only valid if a query unambiguously identifies exactly one concept, and
  there is no cheap automated check for that — so templated queries won. The residual cost is
  that concept phrases recur verbatim across mentions, which is listed under limitations.
- **Held-out design**: **[revised]** only 8 of each topic's 15 notes are concept-bearing; the
  other 7 carry topic vocabulary but no concept and are therefore in no query's relevant set.
  ~47% of the vault is pure distractor material. (The original "queries from a random 50% of
  notes" doesn't map onto concept-based relevance, but this preserves its intent: a benchmark
  where every note is some query's target is too easy.)
- **Output**: `eval/vault/` (committed) and `eval/ground-truth.json`
  (`{id, query, topic, concept, relevant_paths[]}` per case, plus generator config + seed).

**Off-track check:** if you find yourself hand-labeling relevance per query, stop — the design
goal was relevance *by construction*. Redesign the generator instead.

## Milestone 2 — Runner + metrics (`eval/run.js`)

- For each query × system: run retrieval, record `{returned_paths, token_count, latency_ms}`.
- **[revised]** How the two retrieval systems map onto the *same* `retrieve()` call, so the
  comparison stays apples-to-apples: **graph** = `{k: 5, hops: 2}`; **vector** =
  `{k: 200, hops: 0}` (large k, no BFS, ranked purely by vector distance, trimmed to the same
  budget). No separate embedding pipeline exists anywhere in `eval/`.
- Metrics (write these yourself — they're ~30 lines total, and writing them is the point):
  - **recall@budget** = |returned ∩ relevant| / |relevant| — the headline metric, since both
    systems get the same token budget.
  - **precision@budget** = |returned ∩ relevant| / |returned| — catches BFS pulling in junk.
  - **MRR** over the ranked list — did the best stuff come first?
  - **mean tokens returned** — the cost side of the claim.
- Report per-system means over all queries, plus the standard deviation. If the recall gap
  between systems is smaller than ~1 std-dev of the per-query differences, report "no
  significant difference" — that's a legitimate (and credible) finding.
- Output: one JSON per run under `eval/results/` (config + per-query rows + summary), and a
  markdown table printer. Never overwrite results; name files by timestamp + config hash.
- **Unit-test the metric functions** with tiny hand-computed cases (e.g. 2 relevant, 1
  retrieved → recall 0.5). If the metrics are wrong, everything downstream is fiction. See
  gar-mem's REVIEW note about honest engineering — same principle.

## Milestone 3 — Experiments (run only after M1+M2 are frozen)

Freeze the vault, queries, and metrics BEFORE looking at any comparison numbers (pre-
registration, per AI-PROJECT-BEFORE.md). Then:

1. **Headline**: graph vs. vector vs. full-vault at tokenBudget=2000. → the README table.
2. **Budget sweep**: 500 / 1000 / 2000 / 4000 tokens → recall-vs-budget curve. This is the
   most interesting chart: where does graph expansion help most?
3. **Hops ablation**: hops=0 (≡ vector-only sanity check — should match baseline 2 almost
   exactly; if not, your harness has a bug), 1, 2, 3.
4. **Trim policy** (stretch): current "break at first oversized node" vs. skip-and-continue
   (REVIEW finding #8) — a real design question your harness can settle.

### Results **[revised — added]**

All four experiments ran on 2026-07-25 against the frozen seed-20260725 vault. Full tables in
README § Evaluation; raw rows in `eval/results/`. Summary:

1. **Headline (budget 2000): graph and vector are byte-identical.** Not a harness bug — the
   spec's own sanity check ("hops=0 should match the vector baseline; if not, your harness has
   a bug") fired, and the cause turned out to be in `retrieve()`, not the harness. Seeds are
   ranked strictly ahead of expanded nodes, so `k=5` seeds exhaust a 2000-token budget and
   expansion returns nothing. Logged as REVIEW finding #10.
2. **Budget sweep: graph loses where expansion is live.** −9.4 pp recall at budget 4000
   (t = −7.83), −3.2 pp at 8000 (t = −2.05). Identical below 4000 for the reason above.
3. **Hops ablation is degenerate at defaults** — hops 0/1/2/3 give identical output. Replaced
   as the informative experiment by a **seed-count sweep** (k ∈ {1,2,3,5,10}, hops=2), which
   forces expansion into the budget: recall falls monotonically as expansion's share of the
   returned notes rises (31.4% at k=1 with 3.4 expanded notes, up to 58.9% at k=5 with 0).
4. **Trim policy (stretch) not run.** The break-vs-skip question is only interesting once
   expansion earns its place in the budget at all; on current evidence it doesn't, so measuring
   the trim policy would be polishing a component that shouldn't run. Left as future work.

**The project's central hypothesis is not supported by its own benchmark.** That is written up
as the headline of README § Evaluation rather than buried, with a limitations paragraph
explaining the one thing the benchmark genuinely cannot see: associative (as opposed to
topical) relevance, which is what graph expansion was actually for and which no non-circular
ground-truth rule was found for.

## Honest-numbers rules

- Expect graph retrieval to LOSE some configurations (e.g. high budgets, or precision). Report
  it. "Graph expansion helps at tight budgets but adds noise at loose ones" is a *better*
  resume line than a suspicious clean sweep — and it's what an interviewer will believe.
- The vault is synthetic and its link structure matches the generator's assumptions — say so
  in the README's limitations section. One paragraph of stated limitations buys enormous
  credibility.
- Fixed random seed for vault generation; commit the generated vault or the seed + generator
  version.

## Definition of done

- `npm run eval` regenerates nothing, runs all systems on the frozen vault, prints the table.
- README section with: the headline table, the budget-sweep chart, the ground-truth rule in
  one sentence, and limitations.
- Resume bullet updated with the real numbers (replacing the removed "cuts context cost" claim).

**[revised] Status:** first two are done. The README section carries the headline table, the
budget sweep, the seed sweep (in place of the budget-sweep *chart* — a five-row table beat a
chart at this size), the one-sentence ground-truth rule, and limitations.

The resume bullet is **left for Deion to write**, but the defensible claims from the run are:
graph retrieval returns 98.5% fewer tokens than full-vault loading at 59% recall (the token
claim is real but is a property of *retrieval*, not of the graph); and the honest version of
the graph claim is that a benchmark was built which falsified it, with the inertness bug (#10)
as the concrete finding. The "graph beats vector search" line is not supportable and should
not be written.

## File layout & commands **[revised — added]**

```
eval/
  vocab.js            # 20 authored topic vocabularies (terms, mechanisms, concepts)
  rng.js              # seeded mulberry32 PRNG — every random choice goes through it
  generate-vault.js   # seed -> eval/vault/*.md + eval/ground-truth.json
  metrics.js          # recall / precision / MRR / mean+stddev / paired difference
  metrics.test.js     # hand-computed cases, `node --test`
  run.js              # runs the experiments, writes eval/results/, prints tables
  vault/              # committed, generated, frozen
  data/eval-index.db  # gitignored — rebuild with `npm run eval:index`
  results/            # one timestamped JSON per run, never overwritten
```

```bash
npm run eval:generate   # regenerate vault + ground truth from the seed (rarely)
npm run eval:index      # index eval/vault into eval/data/eval-index.db (needs Ollama)
npm run eval:test       # unit-test the metric functions
npm run eval            # run all experiments against the frozen vault, print tables
```

The eval vault and DB are entirely separate from the real `vault/` and `data/index.db`;
nothing in `eval/` writes to either.

## Rough effort map

M1 is ~half the total work and all of the thinking. M2 is a day. M3 is an evening of running
things + a day of writing up. If M1 feels easy, your ground-truth rule is probably too naive —
revisit the paraphrased-queries and held-out-notes requirements.
