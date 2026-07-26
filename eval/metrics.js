/**
 * Retrieval metrics. Deliberately small and dependency-free — if these are
 * wrong, every number downstream is fiction, so they are unit-tested against
 * hand-computed cases in metrics.test.js.
 *
 * `returned` is an ordered array of note paths (best first).
 * `relevant` is a Set or array of note paths.
 */

const asSet = (relevant) => (relevant instanceof Set ? relevant : new Set(relevant));

/** |returned ∩ relevant| / |relevant| — of everything that mattered, how much came back. */
export function recall(returned, relevant) {
  const rel = asSet(relevant);
  if (rel.size === 0) return 0;
  const hits = new Set(returned.filter((p) => rel.has(p)));
  return hits.size / rel.size;
}

/** |returned ∩ relevant| / |returned| — of what came back, how much mattered. */
export function precision(returned, relevant) {
  if (returned.length === 0) return 0;
  const rel = asSet(relevant);
  const hits = new Set(returned.filter((p) => rel.has(p)));
  return hits.size / returned.length;
}

/** 1 / (1-based rank of the first relevant result); 0 if none is relevant. */
export function reciprocalRank(returned, relevant) {
  const rel = asSet(relevant);
  for (let i = 0; i < returned.length; i++) {
    if (rel.has(returned[i])) return 1 / (i + 1);
  }
  return 0;
}

export function mean(values) {
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

/** Sample standard deviation (n-1). Returns 0 for fewer than two values. */
export function stddev(values) {
  if (values.length < 2) return 0;
  const m = mean(values);
  const variance = values.reduce((acc, v) => acc + (v - m) ** 2, 0) / (values.length - 1);
  return Math.sqrt(variance);
}

/**
 * Paired comparison of two systems over the same queries.
 *
 * Uses the *paired* differences rather than comparing two independent means:
 * queries vary enormously in difficulty, and pairing removes that shared
 * variance. `meanDiff / stderr` is a paired t-statistic; |t| >= 2 is roughly
 * p < 0.05 at these sample sizes.
 *
 * `significant` is false when the difference is small relative to its own
 * spread — which is a legitimate finding, not a failed experiment.
 */
export function pairedComparison(aValues, bValues) {
  if (aValues.length !== bValues.length) {
    throw new Error(
      `pairedComparison needs equal-length series (got ${aValues.length} and ${bValues.length})`
    );
  }
  const diffs = aValues.map((v, i) => v - bValues[i]);
  const meanDiff = mean(diffs);
  // Snap floating-point dust to zero: a perfectly constant difference computes a
  // stddev of ~1e-17 rather than 0, which would otherwise divide out to an
  // astronomical t-statistic and report noise as overwhelming evidence.
  const rawSd = stddev(diffs);
  const scale = Math.max(Math.abs(meanDiff), 1);
  const sd = rawSd < scale * 1e-12 ? 0 : rawSd;
  const stderr = diffs.length > 1 ? sd / Math.sqrt(diffs.length) : 0;

  // With zero spread there is no t-statistic to compute. A constant non-zero
  // difference is as consistent as evidence gets; a constant zero difference is
  // no difference at all.
  const degenerate = stderr === 0;
  const t = degenerate ? (meanDiff === 0 ? 0 : Infinity * Math.sign(meanDiff)) : meanDiff / stderr;

  return {
    meanDiff,
    stddevDiff: sd,
    stderr,
    t,
    n: diffs.length,
    wins: diffs.filter((d) => d > 0).length,
    losses: diffs.filter((d) => d < 0).length,
    ties: diffs.filter((d) => d === 0).length,
    significant: Math.abs(t) >= 2,
  };
}

/** Roll a list of per-query rows into the summary reported per system. */
export function summarise(rows) {
  const series = {
    recall: rows.map((r) => r.recall),
    precision: rows.map((r) => r.precision),
    reciprocalRank: rows.map((r) => r.reciprocalRank),
    tokens: rows.map((r) => r.tokens),
    returned: rows.map((r) => r.returnedCount),
    expanded: rows.map((r) => r.expandedCount ?? 0),
    latencyMs: rows.map((r) => r.latencyMs),
  };
  return {
    queries: rows.length,
    recall: { mean: mean(series.recall), stddev: stddev(series.recall) },
    precision: { mean: mean(series.precision), stddev: stddev(series.precision) },
    mrr: { mean: mean(series.reciprocalRank), stddev: stddev(series.reciprocalRank) },
    tokens: { mean: mean(series.tokens), stddev: stddev(series.tokens) },
    notesReturned: { mean: mean(series.returned), stddev: stddev(series.returned) },
    notesFromExpansion: { mean: mean(series.expanded), stddev: stddev(series.expanded) },
    latencyMs: { mean: mean(series.latencyMs), stddev: stddev(series.latencyMs) },
  };
}
