import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import Database from "better-sqlite3";
import * as sqliteVec from "sqlite-vec";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const EMBEDDING_DIMS = 768; // nomic-embed-text output size
export const DB_PATH = path.join(__dirname, "..", "data", "index.db");

// Schema:
//   nodes(id, path, name, description, type, tags, content_hash, updated)
//   nodes_vec(rowid -> nodes.id, embedding float[768])   -- sqlite-vec virtual table
//   edges(src, dst, type)                                -- type: 'link' | 'similarity'
export function openDb(dbPath = DB_PATH) {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new Database(dbPath);
  sqliteVec.load(db);
  db.pragma("journal_mode = WAL");

  db.exec(`
    CREATE TABLE IF NOT EXISTS nodes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      path TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      description TEXT,
      type TEXT,
      tags TEXT,
      content_hash TEXT NOT NULL,
      updated TEXT
    );

    CREATE VIRTUAL TABLE IF NOT EXISTS nodes_vec USING vec0(
      node_id INTEGER PRIMARY KEY,
      embedding FLOAT[${EMBEDDING_DIMS}]
    );

    CREATE TABLE IF NOT EXISTS edges (
      src INTEGER NOT NULL,
      dst INTEGER NOT NULL,
      type TEXT NOT NULL,
      weight REAL DEFAULT 1.0,
      PRIMARY KEY (src, dst, type),
      FOREIGN KEY (src) REFERENCES nodes(id) ON DELETE CASCADE,
      FOREIGN KEY (dst) REFERENCES nodes(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_edges_src ON edges(src);
    CREATE INDEX IF NOT EXISTS idx_edges_dst ON edges(dst);
  `);

  return db;
}
