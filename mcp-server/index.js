import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

import { retrieve } from "../src/retrieve.js";

const server = new McpServer({
  name: "second-brain",
  version: "0.1.0",
});

server.registerTool(
  "search_memory",
  {
    description:
      "Search the memory vault for notes relevant to a concept or question, expanding through the note graph.",
    inputSchema: {
      query: z
        .string()
        .describe("The concept or question to search the memory vault for"),
      k: z
        .number()
        .optional()
        .describe("number of seed matches, default 5"),
    },
  },
  async ({ query, k }) => {
    try {
      const result = await retrieve(query, k ? { k } : {});

      if (result.nodes.length === 0) {
        return { content: [{ type: "text", text: `No matching notes found for "${query}".` }] };
      }

      const text = result.nodes
        .map((node) => {
          const hop = node.isSeed ? "seed match" : `${node.hopDistance}-hop`;
          return `## ${node.name} (${node.type}, ${hop})\n${node.content}`;
        })
        .join("\n\n---\n\n");

      return { content: [{ type: "text", text }] };
    } catch (err) {
      return {
        isError: true,
        content: [
          {
            type: "text",
            text: `search_memory failed: ${err instanceof Error ? err.message : String(err)}`,
          },
        ],
      };
    }
  }
);

const transport = new StdioServerTransport();
// stdout is reserved for the MCP protocol stream; any diagnostics must go to stderr instead.
await server.connect(transport);
