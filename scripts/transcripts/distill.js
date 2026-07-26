import path from "node:path";
import fs from "node:fs";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.join(__dirname, "..", "..");
const STAGING_DIR = path.join(REPO_ROOT, ".staging", "transcripts");
const VAULT_DIR = path.join(REPO_ROOT, "vault");
const MANIFEST_PATH = path.join(REPO_ROOT, "data", "transcript-manifest.json");

const DEFAULT_MODEL = "claude-haiku-4-5-20251001";
const BUCKETS = new Set(["projects", "areas", "resources", "archives"]);
// Cap what we send to the model per session; beyond this the tail rarely adds
// signal and only adds cost.
const MAX_INPUT_CHARS = 30000;
// Sessions below either floor (e.g. a lone /clear) get no note and no model call.
const MIN_MESSAGES = 3;
const MIN_CONTENT_CHARS = 400;

function sha256(text) {
  return crypto.createHash("sha256").update(text).digest("hex");
}

function loadManifest() {
  try {
    return JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
  } catch {
    return {};
  }
}

function saveManifest(manifest) {
  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n");
}

function buildPrompt(staged) {
  const transcript = staged.content.slice(0, MAX_INPUT_CHARS);
  return `You are distilling a Claude Code conversation transcript into a short permanent note for a personal knowledge vault organized by the PARA method.

Transcript metadata: project "${staged.data.project}", started ${staged.data.started}, ${staged.data.messages} messages.

<transcript>
${transcript}
</transcript>

Write a distilled note capturing: what was worked on, key decisions and their reasoning, and the outcome/state at the end. Omit pleasantries, dead ends that taught nothing, and tool minutiae. 150-400 words in the body.

Classify it into exactly one PARA bucket:
- "projects": work toward a specific active project/goal (most coding sessions).
- "areas": ongoing responsibility with no end date (career, tooling config, habits).
- "resources": reusable reference material / how-to knowledge not tied to one project.
- "archives": clearly finished or abandoned work.

Respond with ONLY a JSON object, no markdown fences, no commentary:
{
  "bucket": "projects" | "areas" | "resources" | "archives",
  "slug": "<kebab-case, 3-6 words, specific to this session's content>",
  "title": "<Title Case display label, 3-6 words, specific. Shown under a dot in a graph view, so keep it short. No date, no trailing punctuation. 'Job Runner Path Bug' is good; 'Conversation Summary' is useless.>",
  "description": "<one sentence, what this note contains>",
  "tags": ["<2-5 lowercase tags>"],
  "body": "<the note body in markdown. You may reference related concepts with [[wikilinks]] where a note about that concept plausibly exists or should exist.>"
}`;
}

function callClaude(prompt, model) {
  const res = spawnSync("claude", ["-p", "--model", model], {
    input: prompt,
    encoding: "utf8",
    maxBuffer: 10 * 1024 * 1024,
    timeout: 180000,
  });
  if (res.error) {
    throw new Error(`failed to run claude CLI: ${res.error.message}`);
  }
  if (res.status !== 0) {
    throw new Error(
      `claude -p exited with ${res.status}: ${(res.stderr || "").slice(0, 500)}`
    );
  }
  return res.stdout;
}

function parseModelJson(raw) {
  // Tolerate accidental fences or prose around the JSON object.
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) {
    throw new Error(`no JSON object in model output: ${raw.slice(0, 200)}`);
  }
  const obj = JSON.parse(raw.slice(start, end + 1));
  if (!BUCKETS.has(obj.bucket)) throw new Error(`invalid bucket: ${obj.bucket}`);
  if (!obj.slug || !obj.body) throw new Error("model output missing slug or body");
  obj.slug = String(obj.slug)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return obj;
}

/** Readable label from a dated slug — the fallback when the model omits a title. */
function deslugTitle(name) {
  return name
    .replace(/^\d{4}-\d{2}-\d{2}-/, "")
    .split("-")
    .filter(Boolean)
    .map((word) => (word.length <= 2 ? word : word[0].toUpperCase() + word.slice(1)))
    .join(" ");
}

function noteFrontmatter(name, note, staged) {
  const tags = Array.isArray(note.tags) ? note.tags : [];
  // `name` is the wikilink key and must stay the dated slug; `title` and `date`
  // are display fields the graph UI renders instead. If the model omitted a
  // title, fall back to the de-dated slug rather than writing an empty label.
  const title = String(note.title ?? "").trim() || deslugTitle(name);
  const date = name.match(/^(\d{4}-\d{2}-\d{2})-/)?.[1] ?? null;
  return [
    "---",
    `name: ${name}`,
    `title: ${JSON.stringify(title)}`,
    ...(date ? [`date: ${JSON.stringify(date)}`] : []),
    `description: ${JSON.stringify(note.description ?? "")}`,
    "type: conversation",
    `tags: ${JSON.stringify(tags)}`,
    `updated: ${staged.data.ended ?? staged.data.started ?? ""}`,
    `sessionId: ${staged.data.sessionId}`,
    "---",
  ].join("\n");
}

async function main() {
  const args = process.argv.slice(2);
  let model = DEFAULT_MODEL;
  let limit = Infinity;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--model") model = args[++i];
    else if (args[i] === "--limit") limit = Number(args[++i]);
  }

  if (!fs.existsSync(STAGING_DIR)) {
    console.error(`nothing to distill: ${STAGING_DIR} does not exist (run npm run extract-transcripts first)`);
    process.exitCode = 1;
    return;
  }

  const manifest = loadManifest();
  const files = fs
    .readdirSync(STAGING_DIR)
    .filter((f) => f.endsWith(".md"))
    .sort();

  let done = 0;
  let skipped = 0;
  let failed = 0;

  for (const file of files) {
    if (done >= limit) break;
    const stagedRaw = fs.readFileSync(path.join(STAGING_DIR, file), "utf8");
    const staged = matter(stagedRaw);
    const sessionId = staged.data.sessionId ?? path.basename(file, ".md");
    const hash = sha256(stagedRaw);

    const prev = manifest[sessionId];
    if (prev && prev.hash === hash) {
      skipped += 1;
      continue;
    }

    const msgCount = Number(staged.data.messages ?? 0);
    if (msgCount < MIN_MESSAGES || staged.content.trim().length < MIN_CONTENT_CHARS) {
      manifest[sessionId] = { hash, skipped: "below-substance-floor" };
      saveManifest(manifest);
      skipped += 1;
      console.error(`skipped ${sessionId} (too small: ${msgCount} messages)`);
      continue;
    }

    try {
      const note = parseModelJson(callClaude(buildPrompt(staged), model));

      const date = String(staged.data.started ?? "").slice(0, 10) || "undated";
      const name = `${date}-${note.slug}`;
      const relPath = path.join(note.bucket, `${name}.md`);
      const absPath = path.join(VAULT_DIR, relPath);

      // A continued session may re-distill: overwriting its own previous note
      // is fine, clobbering someone else's is not.
      if (fs.existsSync(absPath) && prev?.notePath !== relPath) {
        throw new Error(`slug collision: vault/${relPath} already exists and belongs to another session`);
      }
      if (prev && prev.notePath !== relPath) {
        const oldAbs = path.join(VAULT_DIR, prev.notePath);
        if (fs.existsSync(oldAbs)) fs.unlinkSync(oldAbs);
      }

      fs.mkdirSync(path.dirname(absPath), { recursive: true });
      fs.writeFileSync(
        absPath,
        `${noteFrontmatter(name, note, staged)}\n\n${note.body.trim()}\n`
      );

      manifest[sessionId] = { hash, notePath: relPath, distilledAt: new Date().toISOString() };
      saveManifest(manifest); // save per-note so a mid-run failure loses nothing
      done += 1;
      console.error(`distilled ${sessionId} -> vault/${relPath}`);
    } catch (err) {
      failed += 1;
      console.error(`FAILED ${sessionId}: ${err.message}`);
    }
  }

  console.error(`distill: ${done} written, ${skipped} unchanged, ${failed} failed (model: ${model})`);
  if (failed > 0) process.exitCode = 1;
}

main();
