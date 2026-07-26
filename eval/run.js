/**
 * Retrieval benchmark runner.
 *
 *   npm run eval                 # all experiments against the frozen vault
 *   npm run eval -- --budget 2000
 *
 * Regenerates nothing. Reads eval/vault + eval/ground-truth.json + the prebuilt
 * eval index, runs every system on every query, writes a timestamped JSON to
 * eval/results/ and prints markdown tables.
 *
 * The two retrieval systems are the SAME retrieve() call with different options,
 * so the comparison is apples-to-apples by construction:
 *   graph  = { k: 5,   hops: 2 }   the production configuration
 *   vector = { k: 200, hops: 0 }   large candidate pool, no graph expansion
 * Both are trimmed to the identical token budget by the identical trim loop.
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import matter from "gray-matter";

import { retrieve } from "../src/retrieve.js";
import { recall, precision, reciprocalRank, summarise, pairedComparison } from "./metrics.js";
import { EVAL_VAULT_DIR, EVAL_DB_PATH, GROUND_TRUTH_PATH, RESULTS_DIR } from "./paths.js";

const BUDGETS = [500, 1000, 2000, 4000, 8000];
const HEADLINE_BUDGET = 2000;
const HOPS_ABLATION = [0, 1, 2, 3];
// retrieve() ranks every seed ahead of every expanded node, so expansion only
// reaches the output when the budget outlasts the seeds. At k=5 with ~450-token
// notes, five seeds fill a 2000-token budget exactly and graph expansion is
// inert. Sweeping k is the only way to measure expansion where it is live.
const SEED_COUNTS = [1, 2, 3, 5, 10];
const VECTOR_K = 200; // large enough that the token budget binds, not k
const GRAPH_K = 5;

const SYSTEMS = {
  graph: { label: "Graph (k=5, hops=2)", opts: { k: GRAPH_K, hops: 2 } },
  vector: { label: "Vector only (k=200, hops=0)", opts: { k: VECTOR_K, hops: 0 } },
};

const estimateTokens = (text) => Math.ceil(text.length / 4);

function loadGroundTruth() {
  if (!fs.existsSync(GROUND_TRUTH_PATH)) {
    throw new Error(`Missing ${GROUND_TRUTH_PATH}. Run: npm run eval:generate`);
  }
  return JSON.parse(fs.readFileSync(GROUND_TRUTH_PATH, "utf8"));
}

/** Walk the frozen vault once to get the full-vault token cost denominator. */
function fullVaultCost() {
  const stack = [EVAL_VAULT_DIR];
  let tokens = 0;
  let notes = 0;
  while (stack.length) {
    const dir = stack.pop();
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) stack.push(full);
      else if (entry.name.endsWith(".md")) {
        const { content } = matter(fs.readFileSync(full, "utf8"));
        tokens += estimateTokens(content.trim());
        notes += 1;
      }
    }
  }
  return { tokens, notes };
}

async function runSystem(cases, opts, tokenBudget) {
  const rows = [];
  for (const testCase of cases) {
    const started = Date.now();
    const result = await retrieve(testCase.query, {
      ...opts,
      tokenBudget,
      dbPath: EVAL_DB_PATH,
      vaultDir: EVAL_VAULT_DIR,
    });
    const latencyMs = Date.now() - started;
    const returned = result.nodes.map((n) => n.path);
    const relevant = testCase.relevant_paths;

    rows.push({
      id: testCase.id,
      query: testCase.query,
      returnedCount: returned.length,
      // How many of the returned notes actually came from graph expansion. If
      // this is 0 the graph system is behaving identically to pure vector search.
      expandedCount: result.nodes.filter((n) => n.hopDistance > 0).length,
      tokens: result.nodes.reduce((sum, n) => sum + estimateTokens(n.content), 0),
      latencyMs,
      recall: recall(returned, relevant),
      precision: precision(returned, relevant),
      reciprocalRank: reciprocalRank(returned, relevant),
      returned,
    });
  }
  return rows;
}

const pct = (v) => `${(v * 100).toFixed(1)}%`;
const pm = (m, sd, fmt) => `${fmt(m)} ± ${fmt(sd)}`;
const num = (v) => v.toFixed(0);

function markdownTable(header, rows) {
  const widths = header.map((h, i) =>
    Math.max(h.length, ...rows.map((r) => String(r[i]).length))
  );
  const line = (cells) => `| ${cells.map((c, i) => String(c).padEnd(widths[i])).join(" | ")} |`;
  return [
    line(header),
    `|${widths.map((w) => "-".repeat(w + 2)).join("|")}|`,
    ...rows.map(line),
  ].join("\n");
}

async function main() {
  const groundTruth = loadGroundTruth();
  const cases = groundTruth.cases;
  const vault = fullVaultCost();

  if (!fs.existsSync(EVAL_DB_PATH)) {
    throw new Error(`Missing ${EVAL_DB_PATH}. Run: npm run eval:index`);
  }

  console.log(
    `Eval vault: ${vault.notes} notes, ${vault.tokens} tokens total ` +
      `(~${Math.round(vault.tokens / vault.notes)} tokens/note, chars/4 heuristic).\n` +
      `${cases.length} queries, ${groundTruth.stats.meanRelevantPerQuery} relevant notes each.\n`
  );

  const results = { budgetSweep: {}, hopsAblation: {}, seedSweep: {} };

  // Experiment 1+2: budget sweep (the 2000 row is also the headline).
  for (const budget of BUDGETS) {
    results.budgetSweep[budget] = {};
    for (const [name, system] of Object.entries(SYSTEMS)) {
      process.stderr.write(`\r  running ${name} @ budget ${budget}...            `);
      const rows = await runSystem(cases, system.opts, budget);
      results.budgetSweep[budget][name] = { label: system.label, rows, summary: summarise(rows) };
    }
  }

  // Experiment 3: hops ablation at the production k, headline budget.
  for (const hops of HOPS_ABLATION) {
    process.stderr.write(`\r  running hops=${hops} ablation...                   `);
    const rows = await runSystem(cases, { k: GRAPH_K, hops }, HEADLINE_BUDGET);
    results.hopsAblation[hops] = { rows, summary: summarise(rows) };
  }

  // Experiment 4: seed-count sweep — how much budget is left for expansion?
  for (const k of SEED_COUNTS) {
    process.stderr.write(`\r  running seed sweep k=${k}...                       `);
    const graphRows = await runSystem(cases, { k, hops: 2 }, HEADLINE_BUDGET);
    results.seedSweep[k] = { rows: graphRows, summary: summarise(graphRows) };
  }
  process.stderr.write("\r".padEnd(60) + "\r");

  // ---- Headline table ----
  const headline = results.budgetSweep[HEADLINE_BUDGET];
  const graphSummary = headline.graph.summary;
  const vectorSummary = headline.vector.summary;

  const headlineRows = [
    [
      SYSTEMS.graph.label,
      pm(graphSummary.recall.mean, graphSummary.recall.stddev, pct),
      pm(graphSummary.precision.mean, graphSummary.precision.stddev, pct),
      graphSummary.mrr.mean.toFixed(3),
      num(graphSummary.tokens.mean),
      graphSummary.notesReturned.mean.toFixed(1),
    ],
    [
      SYSTEMS.vector.label,
      pm(vectorSummary.recall.mean, vectorSummary.recall.stddev, pct),
      pm(vectorSummary.precision.mean, vectorSummary.precision.stddev, pct),
      vectorSummary.mrr.mean.toFixed(3),
      num(vectorSummary.tokens.mean),
      vectorSummary.notesReturned.mean.toFixed(1),
    ],
    [
      "Full vault (load everything)",
      "100.0%",
      pct(groundTruth.stats.meanRelevantPerQuery / vault.notes),
      "n/a",
      String(vault.tokens),
      String(vault.notes),
    ],
  ];

  console.log(`## Headline — token budget ${HEADLINE_BUDGET}\n`);
  console.log(
    markdownTable(
      ["System", "recall@budget", "precision@budget", "MRR", "mean tokens", "notes"],
      headlineRows
    )
  );

  const cmp = pairedComparison(
    headline.graph.rows.map((r) => r.recall),
    headline.vector.rows.map((r) => r.recall)
  );
  results.headlineComparison = cmp;
  console.log(
    `\nPaired recall difference (graph − vector): ${(cmp.meanDiff * 100).toFixed(1)} pp, ` +
      `t = ${Number.isFinite(cmp.t) ? cmp.t.toFixed(2) : "inf"}, ` +
      `graph wins ${cmp.wins} / loses ${cmp.losses} / ties ${cmp.ties} of ${cmp.n}.`
  );
  console.log(
    cmp.significant
      ? `→ Difference is larger than its own noise (|t| ≥ 2).`
      : `→ NO SIGNIFICANT DIFFERENCE: the gap is within the per-query noise.`
  );

  const savings = 1 - graphSummary.tokens.mean / vault.tokens;
  console.log(
    `\nToken cost: graph returns ~${num(graphSummary.tokens.mean)} tokens vs ` +
      `${vault.tokens} for the full vault — ${pct(savings)} fewer.`
  );

  // ---- Budget sweep ----
  console.log(`\n## Budget sweep — recall@budget\n`);
  results.budgetComparisons = {};
  console.log(
    markdownTable(
      ["Budget", "Graph recall", "Vector recall", "Δ (pp)", "t", "significant?", "expanded notes"],
      BUDGETS.map((b) => {
        const g = results.budgetSweep[b].graph.summary;
        const v = results.budgetSweep[b].vector.summary;
        const c = pairedComparison(
          results.budgetSweep[b].graph.rows.map((r) => r.recall),
          results.budgetSweep[b].vector.rows.map((r) => r.recall)
        );
        results.budgetComparisons[b] = c;
        const delta = (g.recall.mean - v.recall.mean) * 100;
        return [
          String(b),
          pct(g.recall.mean),
          pct(v.recall.mean),
          `${delta >= 0 ? "+" : ""}${delta.toFixed(1)}`,
          Number.isFinite(c.t) ? c.t.toFixed(2) : "inf",
          c.significant ? "yes" : "no",
          g.notesFromExpansion.mean.toFixed(1),
        ];
      })
    )
  );

  // ---- Hops ablation ----
  console.log(`\n## Hops ablation — k=${GRAPH_K}, budget ${HEADLINE_BUDGET}\n`);
  console.log(
    markdownTable(
      ["hops", "recall", "precision", "MRR", "mean tokens", "notes returned"],
      HOPS_ABLATION.map((h) => {
        const s = results.hopsAblation[h].summary;
        return [
          String(h),
          pct(s.recall.mean),
          pct(s.precision.mean),
          s.mrr.mean.toFixed(3),
          num(s.tokens.mean),
          s.notesReturned.mean.toFixed(1),
        ];
      })
    )
  );

  // ---- Seed-count sweep ----
  console.log(`\n## Seed-count sweep — hops=2, budget ${HEADLINE_BUDGET}\n`);
  console.log(
    markdownTable(
      ["k (seeds)", "recall", "precision", "MRR", "notes returned", "of which expanded"],
      SEED_COUNTS.map((k) => {
        const s = results.seedSweep[k].summary;
        return [
          String(k),
          pct(s.recall.mean),
          pct(s.precision.mean),
          s.mrr.mean.toFixed(3),
          s.notesReturned.mean.toFixed(1),
          s.notesFromExpansion.mean.toFixed(1),
        ];
      })
    )
  );

  const headlineExpanded = graphSummary.notesFromExpansion.mean;
  if (headlineExpanded === 0) {
    console.log(
      `\n! At the shipped defaults (k=${GRAPH_K}, budget ${HEADLINE_BUDGET}) graph expansion\n` +
        `  contributed 0 notes on every query: retrieve() ranks all seeds ahead of all\n` +
        `  expanded nodes, and ${GRAPH_K} seeds already exhaust the budget. The graph and\n` +
        `  vector rows above are identical because the systems are identical here.`
    );
  }

  // ---- Persist ----
  const config = {
    budgets: BUDGETS,
    headlineBudget: HEADLINE_BUDGET,
    hopsAblation: HOPS_ABLATION,
    seedCounts: SEED_COUNTS,
    graphK: GRAPH_K,
    vectorK: VECTOR_K,
    generatorSeed: groundTruth.generator.seed,
  };
  const hash = crypto.createHash("sha256").update(JSON.stringify(config)).digest("hex").slice(0, 8);
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  fs.mkdirSync(RESULTS_DIR, { recursive: true });
  const outPath = path.join(RESULTS_DIR, `${stamp}-${hash}.json`);
  fs.writeFileSync(
    outPath,
    JSON.stringify({ config, vault, groundTruthStats: groundTruth.stats, results }, null, 2) + "\n"
  );
  console.log(`\nWrote ${path.relative(process.cwd(), outPath)}`);
}

main().catch((err) => {
  console.error("Eval run failed:", err.message);
  process.exitCode = 1;
});
