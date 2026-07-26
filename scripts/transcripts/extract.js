#!/usr/bin/env node
// Convert Claude Code session transcripts (JSONL) into clean markdown files.
//
// Usage:
//   node scripts/transcripts/extract.js <path.jsonl> [more.jsonl...]
//   node scripts/transcripts/extract.js --all
//   <SessionEnd hook JSON> | node scripts/transcripts/extract.js
//
// All diagnostics go to stderr; stdout stays silent (this runs from a hook).

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";
import { homedir } from "node:os";
import path from "node:path";
import { glob } from "node:fs/promises";

const REPO_ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..", "..");
const OUTPUT_DIR = path.join(REPO_ROOT, ".staging", "transcripts");

function log(...args) {
  console.error(...args);
}

// --- text extraction / cleaning -------------------------------------------------

function extractText(content) {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .filter((block) => block && block.type === "text" && typeof block.text === "string")
      .map((block) => block.text)
      .join("");
  }
  return "";
}

function isToolResultOnly(content) {
  return (
    Array.isArray(content) &&
    content.length > 0 &&
    content.every((block) => block && block.type === "tool_result")
  );
}

function stripSystemReminders(text) {
  return text.replace(/<system-reminder>[\s\S]*?<\/system-reminder>/g, "");
}

function extractTagValue(text, tag) {
  const match = text.match(new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`));
  return match ? match[1].trim() : null;
}

// Returns the cleaned message text, or null if the message should be skipped.
function cleanUserText(rawText) {
  if (rawText.includes("<local-command-stdout>") || rawText.includes("<local-command-caveat>")) {
    return null;
  }
  if (rawText.startsWith("Base directory for this skill:")) {
    return null;
  }
  if (rawText.includes("<command-name>")) {
    const name = extractTagValue(rawText, "command-name");
    const args = extractTagValue(rawText, "command-args");
    if (!name) return null;
    return args ? `${name} ${args}` : name;
  }
  const stripped = stripSystemReminders(rawText).trim();
  if (stripped.length === 0) return null;
  return stripped;
}

// --- parsing a single transcript -------------------------------------------------

async function parseTranscript(filePath) {
  const kept = []; // { role, text, timestamp, cwd }
  const rl = createInterface({
    input: createReadStream(filePath, "utf8"),
    crlfDelay: Infinity,
  });

  for await (const line of rl) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    let entry;
    try {
      entry = JSON.parse(trimmed);
    } catch {
      continue; // skip malformed lines
    }

    if (entry.type !== "user" && entry.type !== "assistant") continue;
    if (entry.isSidechain === true) continue;
    const message = entry.message;
    if (!message) continue;

    const content = message.content;

    if (entry.type === "user" && isToolResultOnly(content)) continue;

    const rawText = extractText(content);
    if (rawText.length === 0) continue;

    let text;
    if (entry.type === "user") {
      text = cleanUserText(rawText);
      if (text === null) continue;
    } else {
      text = rawText.trim();
      if (text.length === 0) continue;
    }

    kept.push({
      role: entry.type,
      text,
      timestamp: entry.timestamp,
      cwd: entry.cwd,
      sessionId: entry.sessionId,
    });
  }

  return kept;
}

// --- rendering ---------------------------------------------------------------

function mostCommonCwd(kept) {
  const counts = new Map();
  for (const m of kept) {
    if (!m.cwd) continue;
    counts.set(m.cwd, (counts.get(m.cwd) ?? 0) + 1);
  }
  let best = null;
  let bestCount = -1;
  for (const [cwd, count] of counts) {
    if (count > bestCount) {
      best = cwd;
      bestCount = count;
    }
  }
  return best;
}

function yamlEscape(value) {
  if (value === null || value === undefined) return '""';
  const str = String(value);
  if (/[:#"'\n]/.test(str) || str.trim() !== str) {
    return JSON.stringify(str);
  }
  return str;
}

function renderMarkdown({ sessionId, project, projectSlug, started, ended, messages, source }) {
  const frontmatter = [
    "---",
    `sessionId: ${yamlEscape(sessionId)}`,
    `project: ${yamlEscape(project)}`,
    `projectSlug: ${yamlEscape(projectSlug)}`,
    `started: ${yamlEscape(started)}`,
    `ended: ${yamlEscape(ended)}`,
    `messages: ${messages.length}`,
    `source: ${yamlEscape(source)}`,
    "---",
    "",
  ].join("\n");

  const body = messages
    .map((m) => `## ${m.role === "user" ? "User" : "Assistant"}\n${m.text}`)
    .join("\n\n");

  return `${frontmatter}\n${body}\n`;
}

// --- main per-file processing --------------------------------------------------

async function extractOne(filePath) {
  const absPath = path.resolve(filePath);
  const kept = await parseTranscript(absPath);

  if (kept.length === 0) {
    log(`skipped ${path.basename(absPath, ".jsonl")} (0 messages)`);
    return;
  }

  const sessionId = kept[kept.length - 1].sessionId ?? path.basename(absPath, ".jsonl");
  const cwd = mostCommonCwd(kept);
  const project = cwd ? path.basename(cwd) : "unknown";
  const projectSlug = path.basename(path.dirname(absPath));
  const started = kept[0].timestamp;
  const ended = kept[kept.length - 1].timestamp;

  const markdown = renderMarkdown({
    sessionId,
    project,
    projectSlug,
    started,
    ended,
    messages: kept,
    source: absPath,
  });

  await mkdir(OUTPUT_DIR, { recursive: true });
  const outPath = path.join(OUTPUT_DIR, `${sessionId}.md`);
  await writeFile(outPath, markdown, "utf8");

  const relOut = path.relative(REPO_ROOT, outPath);
  log(`extracted ${sessionId} (${kept.length} messages) -> ${relOut}`);
}

// --- CLI entry points ------------------------------------------------------------

async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString("utf8");
}

async function main() {
  const args = process.argv.slice(2);

  let files;
  if (args.length === 1 && args[0] === "--all") {
    const pattern = path.join(homedir(), ".claude", "projects", "*", "*.jsonl");
    files = [];
    for await (const f of glob(pattern)) files.push(f);
    files.sort();
    if (files.length === 0) {
      log(`no transcripts found matching ${pattern}`);
      return;
    }
  } else if (args.length > 0) {
    files = args;
  } else {
    const stdinData = await readStdin();
    let payload;
    try {
      payload = JSON.parse(stdinData);
    } catch {
      payload = null;
    }
    const transcriptPath = payload && typeof payload.transcript_path === "string" ? payload.transcript_path : null;
    if (!transcriptPath) {
      log("Usage: extract.js <path.jsonl> [more.jsonl...] | --all | <hook JSON on stdin>");
      process.exitCode = 1;
      return;
    }
    files = [transcriptPath];
  }

  for (const file of files) {
    try {
      await extractOne(file);
    } catch (err) {
      log(`error processing ${file}: ${err.message}`);
    }
  }
}

main().catch((err) => {
  log(`fatal: ${err.stack || err.message}`);
  process.exitCode = 1;
});
