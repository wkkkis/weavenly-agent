# Weavenly for AI agents

Let your AI agent find jobs for you in [Weavenly's](https://weavenly.app) free job index and help you apply. The
index reads open jobs from employers' own career sites (Greenhouse, Lever, Ashby, Workday and more) every few hours
and adds US H-1B and green card filings by employer. No key, no account, no cost.

This repo has three ways in:

| | For | What it is |
|---|---|---|
| [`agent.md`](agent.md) | any agent that can read a link (cloud agents, chat assistants with browsing) | the whole workflow on one page |
| [`plugin/`](plugin) | Claude Code, and any agent that reads `SKILL.md` skills | five skills and the remote MCP server |
| [`packages/mcp`](packages/mcp) | MCP clients that run local servers (Claude Desktop, Cursor, VS Code, …) | `npx -y @weavenly/mcp` |

Your profile and résumé stay with you and your agent: the index only ever receives search filters such as
`q=backend engineer&country=US`.

## One prompt

Paste this to an agent that can open links:

```
Read https://weavenly.app/agent.md and help me find a job.
```

## Claude Code

```bash
claude plugin marketplace add wkkkis/weavenly-agent
claude plugin install weavenly@weavenly
```

Then ask: "Set up my job-search profile", "Find me remote backend jobs that sponsor H-1B", "Tailor my résumé for
this job", "Fill this application".

## MCP clients

Remote (no install): `https://api.weavenly.app/mcp`.

Local, in your client's config:

```json
{
  "mcpServers": {
    "weavenly": { "command": "npx", "args": ["-y", "@weavenly/mcp"] }
  }
}
```

## The skills

| Skill | Does |
|---|---|
| [`weavenly-profile`](plugin/skills/weavenly-profile/SKILL.md) | interviews you and keeps `weavenly-profile.md`: roles, level, places, visa, pay, application answers |
| [`weavenly-find-jobs`](plugin/skills/weavenly-find-jobs/SKILL.md) | turns the profile into searches, judges relevance, reads the best postings, keeps a shortlist in `weavenly-jobs.md` |
| [`weavenly-market`](plugin/skills/weavenly-market/SKILL.md) | who is hiring now, what a company hires for most and where, its H-1B filings, the weekly hiring report, and a plan to prepare for a company from its real postings |
| [`weavenly-resume`](plugin/skills/weavenly-resume/SKILL.md) | writes or tailors an ATS-friendly PDF résumé from true facts only |
| [`weavenly-apply`](plugin/skills/weavenly-apply/SKILL.md) | fills an application on the employer's site and stops before Submit until you say yes |

What the skills never let the agent do: submit without your yes, create accounts or passwords, solve CAPTCHAs,
invent facts, pay, or apply in bulk.

## The API

`https://api.weavenly.app/v1` (JSON) and `https://api.weavenly.app/mcp` (MCP). Endpoints and filters:
[api.weavenly.app](https://api.weavenly.app/). Limits: 30 requests a minute and 500 a day per address, less
from cloud servers; 20 results a page, 200 per search. Free to use, read and quote with a link to weavenly.app;
bulk copying or reselling the data needs written permission. The server's code is in
[wkkkis/weavenly-backend](https://github.com/wkkkis/weavenly-backend/tree/main/api).

## Layout

```
.claude-plugin/marketplace.json   # this repo as a Claude Code plugin marketplace
plugin/
├── .claude-plugin/plugin.json    # the "weavenly" plugin
├── .mcp.json                     # the remote MCP server
├── README.md                     # the plugin's page in plugin directories
└── skills/weavenly-*/SKILL.md    # the five skills
packages/mcp/                     # @weavenly/mcp, the local MCP server (stdio); server.json is its MCP registry entry
.github/workflows/                # ci.yml (checks), publish-mcp.yml (npm release), publish-registry.yml (MCP registry)
agent.md                          # the one-page workflow; weavenly.app/agent.md serves a copy (frontend public/agent.md)
```

## Develop

```bash
cd packages/mcp
npm install
npm run check && npm test     # types, and the server over stdio against a stand-in API
npm run build                 # dist/
WEAVENLY_API_URL=http://localhost:8787/v1 node dist/index.js   # against a local API (wrangler dev)
```

To release the package, bump the version in `package.json`, `server.json` (twice) and `src/server.ts` in
`packages/mcp`, merge, then run "Publish @weavenly/mcp"
from Actions or push the tag `mcp-v<version>`. The workflow (`.github/workflows/publish-mcp.yml`) checks, tests,
builds and publishes with npm provenance, and skips a version npm already has. It signs in with npm trusted
publishing once the package's settings on npmjs.com name this repo and `publish-mcp.yml`; the first publish, before
the package exists, uses the repo secret `NPM_TOKEN` (an npm granular access token with read and write on the
`@weavenly` scope), which can be deleted after.

Once npm has the new version, run "Publish to the MCP registry" from Actions
(`.github/workflows/publish-registry.yml`). It publishes `packages/mcp/server.json` as `io.github.wkkkis/weavenly`
and signs in with GitHub OIDC, so it needs no secret.

## License

MIT
