# Weavenly

Find a job with your own AI agent. This plugin connects Claude to [Weavenly's](https://weavenly.app) free job index
and adds five skills for the whole search, from a profile to a filled application. The index reads open jobs from
employers' own career sites (Greenhouse, Lever, Ashby, Workday and more) every few hours and adds US H-1B and green
card filings by employer. No key and no account.

## Try

- "Set up my job-search profile."
- "Find me remote backend jobs in the US that sponsor H-1B."
- "Who is hiring the most designers this week?"
- "What does Stripe hire for most, and how should I prepare?"
- "Tailor my résumé for this job." / "Fill this application."

## The skills

| Skill | Does |
|---|---|
| `weavenly-profile` | interviews you and keeps your job-search profile in a local file, `weavenly-profile.md` |
| `weavenly-find-jobs` | searches the index, judges the jobs against your profile and keeps a shortlist in `weavenly-jobs.md` |
| `weavenly-market` | who is hiring, what a company hires for, the weekly hiring report, a plan to prepare for a company |
| `weavenly-resume` | writes or tailors a PDF résumé from true facts only |
| `weavenly-apply` | fills an application on the employer's site and stops before Submit until you say yes |

The skills tell the agent never to submit without your yes, create accounts or passwords, solve CAPTCHAs, invent
facts, pay, or apply in bulk.

## What it connects to

- **`https://api.weavenly.app/mcp`**, a read-only MCP server run by Weavenly. It receives the search filters the agent
  passes (for example a job title, a country, a company) and, like any website, the address the request comes from,
  which it uses to limit requests. The skills never send it your profile, résumé or answers.
- **Employers' career sites**, when the agent opens a posting or fills an application you chose. What you apply with
  goes to that employer.

The plugin has no hooks and starts no programs of its own. Your profile, shortlist and résumés are files in your
working folder. Free use has [limits](https://weavenly.app/developers).

[Privacy](https://weavenly.app/privacy) · [Source](https://github.com/wkkkis/weavenly-agent) · MIT
