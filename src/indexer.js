import path from "node:path";
import fs from "node:fs";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";

import { openDb, DB_PATH } from "./db.js";
import { embed } from "./embed.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_VAULT_DIR = path.join(__dirname, "..", "vault");

const WIKILINK_RE = /\[\[([^\]|#]+)/g;

function sha256(content) {
  return crypto.createHash("sha256").update(content).digest("hex");
}

function toVecBuffer(vector) {
  return Buffer.from(new Float32Array(vector).buffer);
}

function walkMarkdownFiles(vaultDir) {
  const results = [];
  if (!fs.existsSync(vaultDir)) return results;

  const stack = [vaultDir];
  while (stack.length) {
    const dir = stack.pop();
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        stack.push(full);
      } else if (entry.isFile() && entry.name.endsWith(".md")) {
        results.push(full);
      }
    }
  }
  return results;
}

function parseWikilinks(body) {
  const names = new Set();
  let match;
  WIKILINK_RE.lastIndex = 0;
  while ((match = WIKILINK_RE.exec(body)) !== null) {
    const name = match[1].trim();
    if (name) names.add(name);
  }
  return [...names];
}

/**
 * Index the vault directory into the SQLite DB.
 * @param {string} [vaultDir]
 * @param {string} [dbPath]
 * @returns {Promise<{scanned:number, embedded:number, skipped:number, deleted:number, edges:number}>}
 */
export async function indexVault(vaultDir = DEFAULT_VAULT_DIR, dbPath = DB_PATH) {
  const db = openDb(dbPath);

  const summary = { scanned: 0, embedded: 0, skipped: 0, deleted: 0, edges: 0 };

  try {
    const previouslyIndexed = new Set(
      db.prepare("SELECT path FROM nodes").all().map((r) => r.path)
    );

    const files = walkMarkdownFiles(vaultDir);
    const currentPaths = new Set(files.map((f) => path.relative(vaultDir, f)));

    // Parse all files up front so we know every note's `name` for link resolution.
    const parsed = [];
    for (const filePath of files) {
      const relPath = path.relative(vaultDir, filePath);
      const raw = fs.readFileSync(filePath, "utf8");
      const { data, content } = matter(raw);
      const contentHash = sha256(raw);
      const name = data.name || path.basename(filePath, path.extname(filePath));
      // Display label only — `name` stays the wikilink resolution key.
      const title = data.title ?? null;
      const dateRaw = data.date ?? null;
      const date =
        dateRaw instanceof Date ? dateRaw.toISOString().slice(0, 10) : dateRaw;
      const description = data.description ?? null;
      const type = data.type ?? null;
      const tags = data.tags !== undefined ? JSON.stringify(data.tags) : null;
      const updatedRaw = data.updated ?? null;
      const updated =
        updatedRaw instanceof Date ? updatedRaw.toISOString() : updatedRaw;
      const links = parseWikilinks(content);

      parsed.push({
        relPath,
        name,
        title,
        date,
        description,
        type,
        tags,
        updated,
        contentHash,
        content,
        links,
      });
    }

    const nameToId = new Map();

    const selectByPath = db.prepare("SELECT id, content_hash FROM nodes WHERE path = ?");
    const insertNode = db.prepare(`
      INSERT INTO nodes (path, name, title, date, description, type, tags, content_hash, updated)
      VALUES (@path, @name, @title, @date, @description, @type, @tags, @contentHash, @updated)
    `);
    const updateNode = db.prepare(`
      UPDATE nodes
      SET name = @name, title = @title, date = @date, description = @description,
          type = @type, tags = @tags, updated = @updated
      WHERE path = @path
    `);
    // content_hash is written separately, only after a successful embed, so a
    // failed embed mid-run leaves the note marked as still needing re-embed.
    const commitHash = db.prepare("UPDATE nodes SET content_hash = ? WHERE id = ?");
    const deleteVec = db.prepare("DELETE FROM nodes_vec WHERE node_id = ?");
    const insertVec = db.prepare("INSERT INTO nodes_vec (node_id, embedding) VALUES (?, ?)");
    const deleteOutgoingLinks = db.prepare("DELETE FROM edges WHERE src = ? AND type = 'link'");
    const insertEdge = db.prepare(`
      INSERT OR REPLACE INTO edges (src, dst, type, weight) VALUES (?, ?, 'link', 1.0)
    `);
    const deleteNodeByPath = db.prepare("SELECT id FROM nodes WHERE path = ?");
    const deleteNodeRow = db.prepare("DELETE FROM nodes WHERE path = ?");
    const deleteEdgesForNode = db.prepare(
      "DELETE FROM edges WHERE src = ? OR dst = ?"
    );

    // First pass: upsert nodes + embeddings, and build name -> id map.
    for (const note of parsed) {
      summary.scanned += 1;
      const existing = selectByPath.get(note.relPath);

      let nodeId;
      let needsEmbed;
      if (existing) {
        nodeId = existing.id;
        needsEmbed = existing.content_hash !== note.contentHash;
        updateNode.run({
          path: note.relPath,
          name: note.name,
          title: note.title,
          date: note.date,
          description: note.description,
          type: note.type,
          tags: note.tags,
          updated: note.updated,
        });
      } else {
        const info = insertNode.run({
          path: note.relPath,
          name: note.name,
          title: note.title,
          date: note.date,
          description: note.description,
          type: note.type,
          tags: note.tags,
          contentHash: "", // pending — real hash committed after the embed succeeds
          updated: note.updated,
        });
        nodeId = Number(info.lastInsertRowid);
        needsEmbed = true;
      }

      nameToId.set(note.name, nodeId);
      note._nodeId = nodeId;

      if (needsEmbed) {
        const embedText = `${note.name}\n${note.description ?? ""}\n${note.content}`;
        const vector = await embed(embedText);
        deleteVec.run(BigInt(nodeId));
        insertVec.run(BigInt(nodeId), toVecBuffer(vector));
        commitHash.run(note.contentHash, nodeId);
        summary.embedded += 1;
      } else {
        summary.skipped += 1;
      }
    }

    // Second pass: recompute outgoing 'link' edges now that all names are known.
    for (const note of parsed) {
      deleteOutgoingLinks.run(note._nodeId);
      for (const linkName of note.links) {
        const dstId = nameToId.get(linkName);
        if (dstId === undefined || dstId === note._nodeId) continue;
        insertEdge.run(note._nodeId, dstId);
        summary.edges += 1;
      }
    }

    // Delete nodes (and their vec/edge rows) for files no longer on disk.
    for (const oldPath of previouslyIndexed) {
      if (!currentPaths.has(oldPath)) {
        const row = deleteNodeByPath.get(oldPath);
        if (row) {
          deleteVec.run(BigInt(row.id));
          deleteEdgesForNode.run(row.id, row.id);
          deleteNodeRow.run(oldPath);
          summary.deleted += 1;
        }
      }
    }

    return summary;
  } finally {
    db.close();
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  indexVault()
    .then((summary) => {
      console.log(
        `Indexed vault: scanned=${summary.scanned} embedded=${summary.embedded} ` +
          `skipped=${summary.skipped} deleted=${summary.deleted} edges=${summary.edges}`
      );
    })
    .catch((err) => {
      console.error("Indexing failed:", err.message);
      process.exitCode = 1;
    });
}
