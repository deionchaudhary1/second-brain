/**
 * Synthetic vault generator for the retrieval benchmark.
 *
 *   npm run eval:generate            # regenerate from the default seed
 *   node eval/generate-vault.js 7    # regenerate from seed 7
 *
 * Writes eval/vault/<topic>/<note>.md and eval/ground-truth.json. Both are
 * committed and frozen; regenerating is rare and invalidates any existing
 * results (they record the seed, so mismatches are detectable).
 *
 * Ground-truth rule
 * -----------------
 * Each topic seeds 6 concepts. Each concept is mentioned by 4-7 of that topic's
 * 8 concept-bearing notes, chosen at random and INDEPENDENTLY OF THE LINK GRAPH.
 * A query paraphrases one concept; its relevant set is exactly the notes that
 * mention it. Defining relevance by link neighbourhood instead would be circular
 * - graph retrieval returns link neighbourhoods, so it would score ~100% by
 * construction and measure nothing.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { makeRng } from "./rng.js";
import {
  TOPICS,
  BODY_TEMPLATES,
  ELABORATION_TEMPLATES,
  FILLER_TEMPLATES,
  QUERY_TEMPLATES,
  TOPIC_INTRO_TEMPLATES,
} from "./vocab.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const VAULT_DIR = path.join(__dirname, "vault");
const GROUND_TRUTH_PATH = path.join(__dirname, "ground-truth.json");

export const CONFIG = {
  seed: 20260725,
  notesPerTopic: 15,
  conceptBearingPerTopic: 8, // the other 7 are pure distractors
  mentionsPerConcept: [4, 7], // inclusive range
  linksPerNote: [3, 5],
  crossTopicLinkRate: 0.12,
  fillerSentencesConceptNote: [4, 6],
  fillerSentencesDistractorNote: [13, 16],
};

const fill = (template, vars) =>
  template.replace(/\$\{(\w+)\}/g, (_, key) => vars[key] ?? `\${${key}}`);

function noteName(topicSlug, index) {
  // Globally unique so wikilink resolution is unambiguous (REVIEW #2 would
  // otherwise confound the benchmark: duplicate basenames silently misroute edges).
  return `${topicSlug}-${String(index + 1).padStart(2, "0")}`;
}

/** Lay out notes, assign concepts, and build the link graph. */
function buildVault(rng) {
  const notes = [];

  for (const topic of TOPICS) {
    for (let i = 0; i < CONFIG.notesPerTopic; i++) {
      notes.push({
        topic,
        name: noteName(topic.slug, i),
        relPath: path.join(topic.slug, `${noteName(topic.slug, i)}.md`),
        indexInTopic: i,
        concepts: [], // concept indices within the topic
        links: [],
      });
    }
  }

  const byTopic = new Map(TOPICS.map((t) => [t.slug, notes.filter((n) => n.topic.slug === t.slug)]));

  // Concept assignment - independent of links, which do not exist yet.
  const groundTruth = [];
  for (const topic of TOPICS) {
    const topicNotes = byTopic.get(topic.slug);
    const bearing = rng.sample(topicNotes, CONFIG.conceptBearingPerTopic);

    topic.concepts.forEach((concept, conceptIndex) => {
      const count = rng.between(...CONFIG.mentionsPerConcept);
      const mentioners = rng.sample(bearing, count);
      for (const note of mentioners) note.concepts.push(conceptIndex);

      groundTruth.push({
        id: `${topic.slug}::${conceptIndex}`,
        topic: topic.slug,
        concept: { mechanism: concept.mechanism, object: concept.object },
        query: fill(rng.pick(QUERY_TEMPLATES), { m: concept.mechanism, o: concept.object }),
        relevant_paths: mentioners.map((n) => n.relPath).sort(),
      });
    });
  }

  // Link graph - built after assignment, so link structure carries no ground-truth information.
  for (const note of notes) {
    const sameTopic = byTopic.get(note.topic.slug).filter((n) => n !== note);
    const otherTopic = notes.filter((n) => n.topic.slug !== note.topic.slug);
    const target = rng.between(...CONFIG.linksPerNote);
    const chosen = new Set();

    while (chosen.size < target) {
      const pool = rng.next() < CONFIG.crossTopicLinkRate ? otherTopic : sameTopic;
      chosen.add(rng.pick(pool).name);
    }
    note.links = [...chosen];
  }

  return { notes, groundTruth };
}

function renderNote(note, rng) {
  const { topic } = note;
  const lines = [];

  lines.push(
    fill(rng.pick(TOPIC_INTRO_TEMPLATES), { title: topic.title, blurb: topic.blurb })
  );
  lines.push("");

  // Concept paragraphs - two body sentences plus an elaboration each.
  for (const conceptIndex of rng.shuffle(note.concepts)) {
    const concept = topic.concepts[conceptIndex];
    const vars = { m: concept.mechanism, o: concept.object };
    const [first, second] = rng.sample(BODY_TEMPLATES, 2);
    lines.push(
      `${fill(first, vars)} ${fill(second, vars)} ${rng.pick(ELABORATION_TEMPLATES)}`
    );
    lines.push("");
  }

  // Filler - topic vocabulary only, no concept content. Distractor notes are
  // padded to a comparable length so note size does not correlate with relevance.
  const fillerRange = note.concepts.length
    ? CONFIG.fillerSentencesConceptNote
    : CONFIG.fillerSentencesDistractorNote;
  const fillerCount = rng.between(...fillerRange);
  const filler = [];
  for (let i = 0; i < fillerCount; i++) {
    const [t1, t2] = rng.sample(topic.terms, 2);
    filler.push(fill(rng.pick(FILLER_TEMPLATES), { t1, t2 }));
    if (filler.length % 4 === 0) {
      lines.push(filler.splice(0).join(" "), "");
    }
  }
  if (filler.length) lines.push(filler.join(" "), "");

  lines.push("## Related");
  lines.push("");
  for (const link of note.links) lines.push(`- [[${link}]]`);
  lines.push("");

  const body = lines.join("\n");
  const description = `${topic.title} note ${note.indexInTopic + 1} — ${topic.blurb}`;
  const frontmatter = [
    "---",
    `name: ${note.name}`,
    `description: ${description}`,
    "type: eval-note",
    `tags: [${topic.slug}]`,
    "---",
    "",
  ].join("\n");

  return frontmatter + body;
}

function main() {
  const seed = process.argv[2] ? Number(process.argv[2]) : CONFIG.seed;
  const rng = makeRng(seed);

  const { notes, groundTruth } = buildVault(rng);

  fs.rmSync(VAULT_DIR, { recursive: true, force: true });
  let words = 0;
  for (const note of notes) {
    const full = path.join(VAULT_DIR, note.relPath);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    const text = renderNote(note, rng);
    words += text.split(/\s+/).length;
    fs.writeFileSync(full, text);
  }

  const relevantSizes = groundTruth.map((g) => g.relevant_paths.length);
  const payload = {
    // No timestamp here on purpose: the file must be byte-identical for a given
    // seed so that regenerating produces an empty git diff, and any real diff is
    // a genuine change to the frozen benchmark.
    generator: { seed, config: CONFIG },
    stats: {
      notes: notes.length,
      topics: TOPICS.length,
      queries: groundTruth.length,
      meanWordsPerNote: Math.round(words / notes.length),
      distractorNotes: notes.filter((n) => n.concepts.length === 0).length,
      meanRelevantPerQuery:
        Math.round((relevantSizes.reduce((a, b) => a + b, 0) / relevantSizes.length) * 100) / 100,
    },
    cases: groundTruth,
  };
  fs.writeFileSync(GROUND_TRUTH_PATH, JSON.stringify(payload, null, 2) + "\n");

  console.log(
    `Generated ${payload.stats.notes} notes across ${payload.stats.topics} topics ` +
      `(seed ${seed}, ~${payload.stats.meanWordsPerNote} words/note, ` +
      `${payload.stats.distractorNotes} distractors).\n` +
      `Ground truth: ${payload.stats.queries} queries, ` +
      `${payload.stats.meanRelevantPerQuery} relevant notes each.`
  );
}

if (import.meta.url === `file://${process.argv[1]}`) main();
