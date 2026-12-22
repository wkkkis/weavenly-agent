#!/usr/bin/env node
// weavenly-mcp: the Weavenly job index as a local MCP server over stdio.
//
//   npx -y @weavenly/mcp                  # in an MCP client's config
//   WEAVENLY_API_URL=http://localhost:8787/v1 npx -y @weavenly/mcp   # another API, e.g. a local wrangler dev
import { StdioServerTransport } from '@modelcontextprotocol/server/stdio';
import { createServer, VERSION } from './server.js';

if (process.argv.includes('--version')) {
  console.log(VERSION);
  process.exit(0);
}

const server = createServer({ api: process.env.WEAVENLY_API_URL });
await server.connect(new StdioServerTransport());
