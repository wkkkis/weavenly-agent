# Weavenly for AI agents

## Keep the docs current (always)

The docs describe the code as it is **now**. A change that alters behaviour, a skill's steps or rules, the MCP
tools, commands, env vars or install steps updates the docs that describe it **in the same commit / PR**.

### Living docs in this repo

- `README.md` — the ways in, install commands, the skills, the API summary, layout, development
- `agent.md` — the one-page workflow for any agent; keep it in step with the skills. weavenly.app serves a copy
  (`public/agent.md` in wkkkis/weavenly-frontend): a change here goes there too
- `packages/mcp/README.md` — the package's config, tools and env vars

The MCP tools mirror the API server's (`api/src/mcp.ts` and `api/src/query.ts` in wkkkis/weavenly-backend): a
change to the server's tools or filters comes here too.

## Rules the skills keep

The person's profile and résumé never go to Weavenly or any other service; applications are never submitted
without the person's explicit yes; agents never create accounts or passwords, solve CAPTCHAs or invent facts.
Don't weaken these.
