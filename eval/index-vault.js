/**
 * Index the frozen eval vault into its own database.
 *
 *   npm run eval:index          # needs Ollama running with nomic-embed-text
 *
 * Kept entirely separate from the real vault/ and data/index.db — this reuses
 * the production indexer, it does not reimplement it.
 */
import { indexVault } from "../src/indexer.js";
import { EVAL_VAULT_DIR, EVAL_DB_PATH } from "./paths.js";

const started = Date.now();
indexVault(EVAL_VAULT_DIR, EVAL_DB_PATH)
  .then((summary) => {
    const seconds = ((Date.now() - started) / 1000).toFixed(1);
    console.log(
      `Indexed eval vault in ${seconds}s: scanned=${summary.scanned} ` +
        `embedded=${summary.embedded} skipped=${summary.skipped} ` +
        `deleted=${summary.deleted} edges=${summary.edges}`
    );
  })
  .catch((err) => {
    console.error("Eval indexing failed:", err.message);
    process.exitCode = 1;
  });
