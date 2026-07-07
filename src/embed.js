const OLLAMA_URL = "http://localhost:11434/api/embeddings";
const MODEL = "nomic-embed-text";

/**
 * Embed a string of text using the local Ollama nomic-embed-text model.
 * @param {string} text
 * @returns {Promise<number[]>} 768-dim embedding vector
 */
export async function embed(text) {
  let res;
  try {
    res = await fetch(OLLAMA_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: MODEL, prompt: text }),
    });
  } catch (err) {
    throw new Error(
      `Failed to reach Ollama at ${OLLAMA_URL}. Is "ollama serve" running? (${err.message})`
    );
  }

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(
      `Ollama embeddings request failed with status ${res.status}: ${body}`
    );
  }

  let data;
  try {
    data = await res.json();
  } catch (err) {
    throw new Error(`Ollama returned non-JSON response: ${err.message}`);
  }

  if (!data || !Array.isArray(data.embedding)) {
    throw new Error(
      `Unexpected Ollama response shape (expected { embedding: number[] }): ${JSON.stringify(
        data
      )}. Is the "${MODEL}" model pulled?`
    );
  }

  return data.embedding;
}
