/**
 * Hand-computed cases for the metric functions. Run with `npm run eval:test`.
 * Every expected value here was worked out on paper, not read off the code.
 */
import test from "node:test";
import assert from "node:assert/strict";

import {
  recall,
  precision,
  reciprocalRank,
  mean,
  stddev,
  pairedComparison,
  summarise,
} from "./metrics.js";

test("recall: 1 of 2 relevant retrieved -> 0.5", () => {
  assert.equal(recall(["a", "x"], ["a", "b"]), 0.5);
});

test("recall: extra irrelevant results do not change it", () => {
  assert.equal(recall(["a", "x", "y", "z"], ["a", "b"]), 0.5);
});

test("recall: all relevant retrieved -> 1", () => {
  assert.equal(recall(["b", "a"], ["a", "b"]), 1);
});

test("recall: nothing retrieved -> 0", () => {
  assert.equal(recall([], ["a", "b"]), 0);
});

test("recall: empty relevant set -> 0 rather than NaN", () => {
  assert.equal(recall(["a"], []), 0);
});

test("recall: duplicate returned paths are not double counted", () => {
  assert.equal(recall(["a", "a"], ["a", "b"]), 0.5);
});

test("precision: 2 of 4 returned are relevant -> 0.5", () => {
  assert.equal(precision(["a", "b", "x", "y"], ["a", "b", "c"]), 0.5);
});

test("precision: nothing returned -> 0 rather than NaN", () => {
  assert.equal(precision([], ["a"]), 0);
});

test("precision: everything returned is relevant -> 1", () => {
  assert.equal(precision(["a", "b"], ["a", "b", "c"]), 1);
});

test("reciprocalRank: first result relevant -> 1", () => {
  assert.equal(reciprocalRank(["a", "x"], ["a"]), 1);
});

test("reciprocalRank: third result is the first relevant -> 1/3", () => {
  assert.equal(reciprocalRank(["x", "y", "a", "b"], ["a", "b"]), 1 / 3);
});

test("reciprocalRank: no relevant result -> 0", () => {
  assert.equal(reciprocalRank(["x", "y"], ["a"]), 0);
});

test("mean: hand case", () => {
  assert.equal(mean([1, 2, 3, 4]), 2.5);
});

test("mean: empty -> 0", () => {
  assert.equal(mean([]), 0);
});

test("stddev: sample stddev of [2,4,4,4,5,5,7,9] is sqrt(32/7)", () => {
  // population sd is 2; sample sd uses n-1 = 7 -> sqrt(32/7) = 2.13809...
  assert.ok(Math.abs(stddev([2, 4, 4, 4, 5, 5, 7, 9]) - Math.sqrt(32 / 7)) < 1e-12);
});

test("stddev: identical values -> 0", () => {
  assert.equal(stddev([3, 3, 3]), 0);
});

test("stddev: single value -> 0", () => {
  assert.equal(stddev([5]), 0);
});

test("pairedComparison: constant +0.2 difference is significant", () => {
  const a = [0.5, 0.6, 0.7, 0.8, 0.9];
  const b = a.map((v) => v - 0.2);
  const result = pairedComparison(a, b);
  assert.ok(Math.abs(result.meanDiff - 0.2) < 1e-12);
  assert.equal(result.stddevDiff, 0);
  assert.equal(result.wins, 5);
  assert.equal(result.losses, 0);
  // The differences are identical, so the sample stddev is exactly 0 once
  // floating-point dust is snapped away — no t-statistic exists, but a perfectly
  // consistent non-zero difference is significant.
  assert.equal(result.stderr, 0);
  assert.equal(result.t, Infinity);
  assert.equal(result.significant, true);
});

test("pairedComparison: two identical series show no difference", () => {
  const a = [0.5, 0.6, 0.7];
  const result = pairedComparison(a, a);
  assert.equal(result.meanDiff, 0);
  assert.equal(result.t, 0);
  assert.equal(result.significant, false);
  assert.equal(result.ties, 3);
});

test("pairedComparison: noisy difference around zero is not significant", () => {
  const a = [0.5, 0.2, 0.9, 0.1, 0.6];
  const b = [0.4, 0.3, 0.5, 0.5, 0.5];
  const result = pairedComparison(a, b);
  assert.equal(result.n, 5);
  assert.equal(result.wins, 3);
  assert.equal(result.losses, 2);
  assert.equal(result.significant, false);
});

test("pairedComparison: mismatched lengths throw", () => {
  assert.throws(() => pairedComparison([1, 2], [1]), /equal-length/);
});

test("summarise: rolls per-query rows into means", () => {
  const rows = [
    { recall: 1, precision: 0.5, reciprocalRank: 1, tokens: 100, returnedCount: 2, latencyMs: 10 },
    { recall: 0, precision: 0, reciprocalRank: 0, tokens: 200, returnedCount: 4, latencyMs: 20 },
  ];
  const s = summarise(rows);
  assert.equal(s.queries, 2);
  assert.equal(s.recall.mean, 0.5);
  assert.equal(s.tokens.mean, 150);
  assert.equal(s.notesReturned.mean, 3);
  assert.equal(s.mrr.mean, 0.5);
});
