/**
 * Backfill `title:` and `date:` into vault note frontmatter.
 *
 *   node scripts/retitle.js              # dry run — prints what it would write
 *   node scripts/retitle.js --apply      # actually rewrite the notes
 *   node scripts/retitle.js --apply --force   # also retitle notes that have one
 *   node scripts/retitle.js --model llama3.1:8b
 *
 * Why titles exist separately from `name`: `name` is the wikilink resolution key
 * (indexer.js keys edges by it), so it has to stay stable and unique. `title` is
 * purely a display label — the graph UI and side panel render it instead of the
 * long `2026-07-06-finance-ai-project-architecture` slug.
 *
 * Frontmatter is edited surgically rather than re-serialised: gray-matter's
 * stringify would reorder keys and restyle quoting across the whole vault, which
 * is a huge diff for no reason and risks mangling hand-written notes.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const VAULT_DIR = path.join(__dirname, "..", "vault");
const OLLAMA_URL = "http://localhost:11434/api/generate";
const DEFAULT_MODEL = "llama3.1:8b";
const MAX_BODY_CHARS = 4000;

const DATE_PREFIX_RE = /^(\d{4}-\d{2}-\d{2})-/;

function walk(dir) {
  const out = [];
  const stack = [dir];
  while (stack.length) {
    const current = stack.pop();
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) stack.push(full);
      else if (entry.name.endsWith(".md")) out.push(full);
    }
  }
  return out.sort();
}

/** Date from the filename prefix, falling back to the `updated` timestamp. */
function deriveDate(relPath, data) {
  const base = path.basename(relPath, ".md");
  const fromName = base.match(DATE_PREFIX_RE);
  if (fromName) return fromName[1];

  const updated = data.updated;
  if (updated instanceof Date) return updated.toISOString().slice(0, 10);
  if (typeof updated === "string" && /^\d{4}-\d{2}-\d{2}/.test(updated)) {
    return updated.slice(0, 10);
  }
  return null;
}

/** Readable title from the slug — the fallback when the model is unusable. */
function deslug(relPath) {
  const base = path.basename(relPath, ".md").replace(DATE_PREFIX_RE, "");
  return base
    .split("-")
    .filter(Boolean)
    .map((word) => (word.length <= 2 ? word : word[0].toUpperCase() + word.slice(1)))
    .join(" ");
}

function buildPrompt(name, description, body) {
  return `Below is a note from a personal knowledge vault. Write a short display title for it.

Note filename: ${name}
Existing one-line description: ${description || "(none)"}

<note>
${body.slice(0, MAX_BODY_CHARS)}
</note>

Rules for the title:
- 3 to 6 words. Never more than 8.
- Describe what the note is actually about, specifically. "Finance-AI Architecture Tradeoffs" is good; "Project Notes" and "Conversation Summary" are useless.
- Title Case. No date, no trailing punctuation, no quotes, no file extension.
- It is a label shown under a dot in a graph view, so it must be short.

Respond with ONLY a JSON object: {"title": "<the title>"}`;
}

async function askModel(model, prompt) {
  const res = await fetch(OLLAMA_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      prompt,
      stream: false,
      format: "json",
      options: { temperature: 0.2 },
    }),
    signal: AbortSignal.timeout(120_000),
  });
  if (!res.ok) throw new Error(`Ollama ${res.status}: ${await res.text().catch(() => "")}`);
  const data = await res.json();
  return JSON.parse(data.response);
}

/**
 * Local models drift and pad. Reject anything that isn't a plausible short
 * title so a bad generation falls back to the slug instead of landing in the
 * vault — the same failure mode that got LLM paraphrasing cut from the eval harness.
 */
function validateTitle(raw) {
  if (typeof raw !== "string") return null;
  let title = raw
    .replace(/\s+/g, " ")
    .replace(/^["'\s]+|["'\s.,;:]+$/g, "")
    .trim();
  if (!title) return null;
  if (title.length > 60) return null;
  const words = title.split(" ").length;
  if (words < 2 || words > 8) return null;
  if (/^(note|notes|summary|conversation|untitled|project notes)$/i.test(title)) return null;
  if (DATE_PREFIX_RE.test(title)) return null;
  return title;
}

/**
 * Insert `title:`/`date:` into the frontmatter block, leaving every other byte
 * of the file untouched. Returns null if the file has no frontmatter.
 */
function insertFrontmatterFields(raw, fields) {
  if (!raw.startsWith("---\n")) return null;
  const end = raw.indexOf("\n---", 4);
  if (end === -1) return null;

  const block = raw.slice(4, end);
  const rest = raw.slice(end);
  const lines = block.split("\n");

  for (const [key, value] of Object.entries(fields)) {
    if (value == null) continue;
    const line = `${key}: ${JSON.stringify(value)}`;
    const existing = lines.findIndex((l) => l.startsWith(`${key}:`));
    if (existing !== -1) {
      lines[existing] = line;
    } else {
      // Keep `title` next to `name`, and `date` next to `title`, so the
      // frontmatter still reads top-to-bottom as identity then metadata.
      const anchor = lines.findIndex((l) => l.startsWith(key === "title" ? "name:" : "title:"));
      lines.splice(anchor === -1 ? 0 : anchor + 1, 0, line);
    }
  }

  return `---\n${lines.join("\n")}${rest}`;
}

async function main() {
  const args = process.argv.slice(2);
  const apply = args.includes("--apply");
  const force = args.includes("--force");
  const modelIndex = args.indexOf("--model");
  const model = modelIndex !== -1 ? args[modelIndex + 1] : DEFAULT_MODEL;

  const files = walk(VAULT_DIR);
  const changes = [];
  let fallbacks = 0;

  for (const file of files) {
    const relPath = path.relative(VAULT_DIR, file);
    const raw = fs.readFileSync(file, "utf8");
    const { data, content } = matter(raw);

    const date = deriveDate(relPath, data);
    const hasTitle = typeof data.title === "string" && data.title.trim().length > 0;

    let title = hasTitle ? data.title.trim() : null;
    let source = hasTitle ? "existing" : null;

    if (!hasTitle || force) {
      try {
        const out = await askModel(model, buildPrompt(relPath, data.description, content));
        title = validateTitle(out.title);
        source = "model";
        if (!title) throw new Error(`rejected title: ${JSON.stringify(out.title)}`);
      } catch (err) {
        title = deslug(relPath);
        source = "fallback";
        fallbacks += 1;
        process.stderr.write(`  ! ${relPath}: ${err.message}\n`);
      }
    }

    changes.push({ file, relPath, title, date, source, hadTitle: hasTitle });
    process.stderr.write(`\r  ${changes.length}/${files.length} processed   `);
  }
  process.stderr.write("\n\n");

  const width = Math.max(...changes.map((c) => c.relPath.length));
  for (const c of changes) {
    const tag = c.source === "fallback" ? " [fallback]" : c.source === "existing" ? " [kept]" : "";
    console.log(`${c.relPath.padEnd(width)}  ${c.date ?? "(no date)"}  ${c.title}${tag}`);
  }

  if (!apply) {
    console.log(
      `\nDry run — nothing written. ${changes.length} notes, ${fallbacks} model fallbacks.\n` +
        `Re-run with --apply to write these into the frontmatter.`
    );
    return;
  }

  let written = 0;
  let skipped = 0;
  for (const c of changes) {
    const raw = fs.readFileSync(c.file, "utf8");
    const updated = insertFrontmatterFields(raw, { title: c.title, date: c.date });
    if (updated === null) {
      console.error(`  ! ${c.relPath}: no frontmatter block, skipped`);
      skipped += 1;
      continue;
    }
    if (updated !== raw) {
      fs.writeFileSync(c.file, updated);
      written += 1;
    }
  }
  console.log(
    `\nWrote ${written} notes (${skipped} skipped, ${fallbacks} fallbacks).\n` +
      `Run \`npm run index\` to pick the new fields up.`
  );
}

main().catch((err) => {
  console.error("Retitle failed:", err.message);
  process.exitCode = 1;
});
