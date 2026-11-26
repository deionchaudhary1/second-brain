# Second Brain demo

Try the graph UI and retrieval CLI with eight synthetic notes about information retrieval.
Use Node.js 22, npm, Git, and [Ollama](https://ollama.com) on macOS or Linux.

## Create the demo vault

Start Ollama with its desktop app or run `ollama serve` in a separate terminal. Install the
embedding model with `ollama pull nomic-embed-text`.

From the repository root, copy the application into a disposable directory and install its
locked dependencies. The archive includes only application files, and the commands below create
a fresh vault and database inside that copy.

```sh
demo_dir=$(mktemp -d "${TMPDIR:-/tmp}/second-brain-demo.XXXXXX")
git archive HEAD package.json package-lock.json src ui mcp-server | tar -x -C "$demo_dir"
cd "$demo_dir"
npm ci
printf 'Demo directory: %s\n' "$demo_dir"
```

Create the notes from inside the demo directory.

```sh
node --input-type=module <<'JS'
import { mkdirSync, writeFileSync } from "node:fs";

const notes = [
  ["Hybrid Search", "concept", "Combining semantic and lexical retrieval.",
   "A hybrid retriever merges or reranks candidates from [[Vector Search]] and [[Inverted Index]]."],
  ["Vector Search", "concept", "Nearest-neighbor search over embedded notes.",
   "Embed the query and use [[Cosine Similarity]] to rank the note vectors. The highest-ranked results become seeds for [[Graph Expansion]]."],
  ["Inverted Index", "concept", "Term-to-document postings for lexical retrieval.",
   "An inverted index maps normalized words to matching document IDs. Use it alongside [[Vector Search]] in [[Hybrid Search]]."],
  ["Cosine Similarity", "reference", "Cosine of the angle between two vectors.",
   "Cosine similarity compares the direction of embeddings. Unit-normalized vectors can be compared by dot product in [[Vector Search]]."],
  ["Graph Expansion", "method", "Retrieving notes linked to the best semantic matches.",
   "Start from the semantic seed matches and traverse wikilinks by hop distance. Use [[Token Budget]] to cap the returned context and [[Worked Example]] to inspect the ranking."],
  ["Token Budget", "method", "Limiting how much text reaches the model.",
   "Estimate the size of each note and add notes in rank order while the total fits. In [[Graph Expansion]], seed notes have priority. Measure the trade-off in [[Retrieval Evaluation]]."],
  ["Retrieval Evaluation", "reference", "Measuring retrieval quality at a fixed context size.",
   "Compare each query's returned notes with known relevant notes. Hold the [[Token Budget]] constant across [[Vector Search]] and lookup methods."],
  ["Worked Example", "example", "A small walkthrough of seeds and linked context.",
   "A ranking question first retrieves [[Vector Search]]. Traversing its links can add [[Graph Expansion]] as context, and [[Retrieval Evaluation]] tests whether that extra context is useful."],
];

mkdirSync("vault", { recursive: true });
for (const [name, type, description, body] of notes) {
  const filename = name.toLowerCase().replaceAll(" ", "-");
  const frontmatter = ["---", `name: ${name}`, `type: ${type}`, `description: ${description}`, "---"];
  writeFileSync(`vault/${filename}.md`, [...frontmatter, "", body, ""].join("\n"));
}
JS
```

## Index and search

```sh
npm run index
npm run index
npm run retrieve -- "What is graph expansion in retrieval?"
```

The first index run embeds eight notes. The second reports `embedded=0` and `skipped=8`,
showing that the index reuses embeddings for unchanged files. The search result includes
semantic seed matches and linked notes marked with their hop distances.

## Explore the graph

Open a second terminal in the demo directory. Run one command in each terminal.

```sh
npm run ui:api
npm run ui:dev
```

Open the URL printed by Vite. Select **Graph Expansion** to read the note in the inspector.
Enter **What is graph expansion in retrieval?** in the search field to color the graph by
retrieval hop and see the matched notes. Stop both processes with Ctrl+C when finished.
