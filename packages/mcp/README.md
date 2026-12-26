# @weavenly/mcp

A local [MCP](https://modelcontextprotocol.io) server over [Weavenly's](https://weavenly.app) free job index:
open jobs from employers' own career sites, refreshed every few hours, plus US H-1B and green card filings by
employer. No key, no account.

## Use

In your MCP client's config (Claude Desktop, Cursor, VS Code, Windsurf, …):

```json
{
  "mcpServers": {
    "weavenly": { "command": "npx", "args": ["-y", "@weavenly/mcp"] }
  }
}
```

Clients that take a remote server can skip the install: `https://api.weavenly.app/mcp`.

## Tools

| Tool | Does |
|---|---|
| `search_jobs` | jobs by words in the title or company (`q`) and filters: `family`, `country`, `state`, `work_mode`, `level` (`internship`, `entry`), `ats`, `company`, `h1b`, `salary_min` + `currency`, `posted_within_days`, `limit` (≤ 20), `cursor` |
| `get_job` | one job by id |
| `job_description` | one job's full description, read from the employer's board now, and the pay it states |
| `search_companies` | companies by the start of their name, or the most open jobs first |
| `get_company` | a company's open jobs by family, its most common titles, places and work modes, new jobs in the last 7 and 30 days, its H-1B filings, its newest jobs |
| `hiring_now` | who is hiring now: companies by jobs first seen in the last `days` (1 to 30), filtered by `family`, `country`, `state`, `work_mode`, `h1b`; `limit` (≤ 50) |
| `hiring_report` | the weekly hiring report (newest, or one `week` like `2026-W51`) |
| `h1b_sponsor` | H-1B and green card filings by employer, by name (`q`) or one employer (`id`) |
| `index_info` | how many jobs and companies, by family, country and work mode; when the data was refreshed |

Each tool call is one GET to `https://api.weavenly.app/v1`. Only the tool's arguments are sent: the server
doesn't read or send anything else from your machine.

Limits: 30 requests a minute and 500 a day per address. Over a limit, the tool answers with an error saying
when to retry.

## Settings

| Env var | Default | |
|---|---|---|
| `WEAVENLY_API_URL` | `https://api.weavenly.app/v1` | another API, e.g. a local `wrangler dev` |

## Skills

The tools find jobs; the skills in [wkkkis/weavenly-agent](https://github.com/wkkkis/weavenly-agent) tell an agent
how to build your profile, judge relevance, tailor a résumé and fill applications that you approve.

MIT
