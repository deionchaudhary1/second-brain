import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const EVAL_DIR = __dirname;
export const EVAL_VAULT_DIR = path.join(__dirname, "vault");
export const EVAL_DB_PATH = path.join(__dirname, "data", "eval-index.db");
export const GROUND_TRUTH_PATH = path.join(__dirname, "ground-truth.json");
export const RESULTS_DIR = path.join(__dirname, "results");
