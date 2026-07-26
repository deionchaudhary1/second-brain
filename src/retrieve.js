import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";

import { openDb, DB_PATH } from "./db.js";
import { embed } from "./embed.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const VAULT_DIR = path.join(__dirname, "..", "vault");

function toVecBuffer(vector) {
  return Buffer.from(new Float32Array(vector).buffer);
}

/**
 * Retrieve the most relevant subgraph of notes for a query: vector search for
 * seed nodes, then graph-expand outward through edges (either direction),
 * ranked by hop distance (seeds first) and trimmed to a token budget.
 *
 * @param {string} query
 * @param {object} [opts]
 * @param {number} [opts.k=5] number of vector-search seed nodes
 * @param {number} [opts.hops=2] max graph expansion depth from seeds
 * @param {number} [opts.tokenBudget=2000] approximate token budget for returned content
 * @param {string} [opts.dbPath] path to the sqlite db
 * @param {string} [opts.vaultDir] vault the db was indexed from; must match `dbPath`
 * @returns {Promise<{query: string, nodes: object[]}>}
 */
export async function retrieve(query, opts = {}) {
  const {
    k = 5,
    hops = 2,
    tokenBudget = 2000,
    dbPath = DB_PATH,
    vaultDir = VAULT_DIR,
  } = opts;

  const db = openDb(dbPath);
  try {
    // Step 1: embed query, vector search for seed nodes.
    const queryVec = await embed(query);
    const buf = toVecBuffer(queryVec);
    const seedRows = db
      .prepare(
        "SELECT node_id, distance FROM nodes_vec WHERE embedding MATCH ? AND k = ? ORDER BY distance"
      )
      .all(buf, k);

    const seedDistance = new Map(); // nodeId -> distance
    for (const row of seedRows) {
      seedDistance.set(Number(row.node_id), row.distance);
    }

    // Step 2: BFS graph expansion up to `hops` levels, either direction.
    const allEdges = db.prepare("SELECT src, dst FROM edges").all();
    const neighbors = new Map(); // nodeId -> Set(neighborId)
    for (const { src, dst } of allEdges) {
      if (!neighbors.has(src)) neighbors.set(src, new Set());
      if (!neighbors.has(dst)) neighbors.set(dst, new Set());
      neighbors.get(src).add(dst);
      neighbors.get(dst).add(src);
    }

    const hopDistance = new Map(); // nodeId -> min hop distance from any seed
    let frontier = [];
    for (const nodeId of seedDistance.keys()) {
      hopDistance.set(nodeId, 0);
      frontier.push(nodeId);
    }

    for (let level = 1; level <= hops; level++) {
      const nextFrontier = [];
      for (const nodeId of frontier) {
        const nbrs = neighbors.get(nodeId);
        if (!nbrs) continue;
        for (const nbrId of nbrs) {
          if (!hopDistance.has(nbrId)) {
            hopDistance.set(nbrId, level);
            nextFrontier.push(nbrId);
          }
        }
      }
      frontier = nextFrontier;
      if (frontier.length === 0) break;
    }

    // Step 3: rank - seeds first (by ascending distance), then 1-hop, then 2-hop, etc.
    // Within a hop-distance group, order by node id for stability.
    const allNodeIds = [...hopDistance.keys()];
    allNodeIds.sort((a, b) => {
      const ha = hopDistance.get(a);
      const hb = hopDistance.get(b);
      if (ha !== hb) return ha - hb;
      if (ha === 0) {
        // both seeds: order by vector distance ascending
        return seedDistance.get(a) - seedDistance.get(b);
      }
      return a - b;
    });

    if (allNodeIds.length === 0) {
      return { query, nodes: [] };
    }

    // Fetch node metadata.
    const getNode = db.prepare(
      "SELECT id, path, name, title, date, description, type FROM nodes WHERE id = ?"
    );

    // Step 4/5: trim to token budget, reading content from disk as we go.
    const resultNodes = [];
    let tokenTotal = 0;

    for (let i = 0; i < allNodeIds.length; i++) {
      const nodeId = allNodeIds[i];
      const row = getNode.get(nodeId);
      if (!row) continue;

      let content = "";
      try {
        const filePath = path.join(vaultDir, row.path);
        const raw = fs.readFileSync(filePath, "utf8");
        const { content: body } = matter(raw);
        content = body.trim();
      } catch (err) {
        // A node in the db with no file on disk almost always means dbPath and
        // vaultDir are out of sync. Returning it silently as empty content would
        // burn a result slot and look like a retrieval miss, so say so loudly.
        // stderr, not stdout — the MCP server reserves stdout for the protocol.
        console.error(
          `retrieve: could not read "${row.path}" under ${vaultDir} (${err.message}); ` +
            `returning it with empty content. Is the index stale or pointed at another vault?`
        );
      }

      const tokenEstimate = Math.ceil(content.length / 4);

      // Always include at least the first node, even if it alone exceeds budget.
      if (resultNodes.length > 0 && tokenTotal + tokenEstimate > tokenBudget) {
        break;
      }

      tokenTotal += tokenEstimate;
      resultNodes.push({
        id: row.id,
        path: row.path,
        name: row.name,
        title: row.title,
        date: row.date,
        description: row.description,
        type: row.type,
        hopDistance: hopDistance.get(nodeId),
        isSeed: hopDistance.get(nodeId) === 0,
        distance: seedDistance.has(nodeId) ? seedDistance.get(nodeId) : null,
        content,
      });
    }

    return { query, nodes: resultNodes };
  } finally {
    db.close();
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const query = process.argv[2];
  if (!query) {
    console.error('Usage: node src/retrieve.js "<query>"');
    process.exitCode = 1;
  } else {
    retrieve(query)
      .then((result) => {
        console.log(JSON.stringify(result, null, 2));
      })
      .catch((err) => {
        console.error("Retrieval failed:", err.message);
        process.exitCode = 1;
      });
  }
}
