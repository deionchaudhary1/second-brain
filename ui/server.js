// Thin read-only API over the SQLite index for the debug UI.
// Exposes /api/nodes, /api/edges, and /api/search?q=... (which calls the exact
// same retrieve() the model uses). CORS is wide-open on purpose: this is a
// local-only dev tool and the Vite dev server runs on a different port.
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import express from "express";
import matter from "gray-matter";

import { openDb } from "../src/db.js";
import { retrieve } from "../src/retrieve.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const VAULT_DIR = path.join(__dirname, "..", "vault");

const PORT = process.env.UI_API_PORT ? Number(process.env.UI_API_PORT) : 3001;

const app = express();

// Permissive CORS for local development only.
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }
  next();
});

// Parse the JSON-string `tags` column into a real array (best-effort).
function parseTags(raw) {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

app.get("/api/nodes", (req, res) => {
  const db = openDb();
  try {
    const rows = db
      .prepare("SELECT id, path, name, title, date, description, type, tags FROM nodes")
      .all();
    res.json(
      rows.map((r) => ({
        id: r.id,
        path: r.path,
        name: r.name,
        title: r.title,
        date: r.date,
        description: r.description,
        type: r.type,
        tags: parseTags(r.tags),
      }))
    );
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    db.close();
  }
});

app.get("/api/edges", (req, res) => {
  const db = openDb();
  try {
    const rows = db
      .prepare("SELECT src, dst, type, weight FROM edges")
      .all();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    db.close();
  }
});

// Body (frontmatter stripped) of a single node's markdown file, so the side
// panel can show content on plain click without running a search.
app.get("/api/content", (req, res) => {
  const id = Number(req.query.id);
  if (!Number.isInteger(id)) {
    res.status(400).json({ error: "Missing or invalid `id` param." });
    return;
  }
  const db = openDb();
  try {
    const row = db.prepare("SELECT path FROM nodes WHERE id = ?").get(id);
    if (!row) {
      res.status(404).json({ error: `No node with id ${id}.` });
      return;
    }
    const filePath = path.join(VAULT_DIR, row.path);
    const raw = fs.readFileSync(filePath, "utf8");
    const { content } = matter(raw);
    res.json({ id, path: row.path, content: content.trim() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    db.close();
  }
});

app.get("/api/search", async (req, res) => {
  const q = req.query.q;
  if (!q || typeof q !== "string") {
    res.status(400).json({ error: "Missing required query param `q`." });
    return;
  }
  try {
    const result = await retrieve(q);
    res.json(result);
  } catch (err) {
    // Common failure here: Ollama not running (embeddings unavailable).
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`[ui:api] Second Brain debug API listening on http://localhost:${PORT}`);
  console.log(`[ui:api]   GET /api/nodes`);
  console.log(`[ui:api]   GET /api/edges`);
  console.log(`[ui:api]   GET /api/search?q=...`);
});
