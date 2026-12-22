---
name: weavenly-market
description: Answer job-market and company questions from the free Weavenly job index, such as who is hiring now, which companies hire for a role or sponsor H-1B visas, what a company hires for most and where, and what the weekly hiring report says. Then help the person prepare for a company with a plan built from its real postings. Use when they ask who is hiring, about a company's hiring, the hiring report, or how to prepare for a company.
---

# The job market and companies, with Weavenly

## What you have

- MCP tools `hiring_now`, `get_company`, `search_companies`, `search_jobs`, `h1b_sponsor`, `hiring_report` and
  `index_info` (remote server `https://api.weavenly.app/mcp`, or the local `npx -y @weavenly/mcp`);
- or plain HTTP: `GET https://api.weavenly.app/v1/hiring`, `/v1/companies/{id}`, `/v1/report` and the rest (see
  the [API reference](https://api.weavenly.app/)).

Free, no key. 30 requests a minute and 500 a day per address. If there is a `weavenly-profile.md`, use it to
pick filters (roles, places, visa) and to tailor the answer. It never leaves the machine.

## What the numbers are, and aren't

The index counts **job postings** on employers' own career sites, refreshed every few hours. "New jobs" means
postings the index first saw in a window. It does not know about interviews, offers, layoffs, headcount or
referrals, and it doesn't hold job descriptions. Say so when someone asks for more than that, and don't fill
the gap with guesses. H-1B numbers are certified petitions (LCAs) and green card filings from US Department of
Labor data for a past period: they show what an employer has filed for, not a promise for a given job.

## Who is hiring now

`hiring_now` ranks companies by jobs first seen in the last `days` (default 7, up to 30). Filter by `family`
(`engineering`, `data`, `design`, `product`, …), `country`, `state` (US), `work_mode`, and `h1b=true` for H-1B
sponsors. Each company comes with its open jobs and H-1B filings.

- Use `days=7` for "this week", `days=30` for a steadier view. A company with many open jobs but few new ones
  isn't growing fast. Say which window you used.
- For a role rather than a family, add a `search_jobs` with `q` (`q=data engineer`, `posted_within_days=14`) and
  count by company yourself.
- Show a short table: company, new jobs, open jobs, H-1B filings, and one line on what stands out. Offer the
  person's matching jobs at the top few with `weavenly-find-jobs`.

## One company

`search_companies q=<start of the name>` gives its id; `get_company` gives:

- `families`: open jobs by job family; `hiring.top_titles`: the most common titles (what it hires for most);
- `hiring.top_places`, `hiring.top_us_states`, `hiring.work_modes`: where and how;
- `hiring.new_jobs_7_days`, `hiring.new_jobs_30_days`: how fast postings appear;
- `h1b`: its H-1B and green card filings; `h1b_sponsor id=<h1b_employer>` breaks them down by occupation and
  state with wage levels and median wages (useful for "what does it sponsor for" and pay expectations);
- `newest_jobs`: its latest postings, with links.

Answer the question asked first, in plain words, then the numbers behind it.

## Prepare for a company

When the person wants to apply or interview somewhere:

1. Pull `get_company`, and the 3 to 5 postings closest to their target role (`search_jobs company=<id> q=…`).
2. **Open those postings** at their `url` and read them. Write down the skills, tools, years and level
   they repeat, the team or product named, location and visa statements.
3. Compare with `weavenly-profile.md`: what they already show, what they have but don't show, real gaps.
4. Give a short plan:
   - which role or roles to aim for, and why;
   - the résumé points to bring forward (then `weavenly-resume` can tailor it);
   - the topics the postings stress, with a few practice questions on each;
   - stories from their own experience to prepare, matched to what the postings ask for;
   - if they need sponsorship: what the company has filed for in their occupation and state, and whether the
     posting says anything about it.
5. For the interview process itself (rounds, format), only cite what the company publishes or what you can
   find and link. If you don't know, say so; don't describe a process you made up.

## The weekly hiring report

`hiring_report` (no week: the newest; or `week=2026-W51`). It counts jobs first seen in that week **on boards
the index already read before the week** (new boards are left out: their jobs were mostly open already), and
gives:

- `newJobs` and `change` (the same boards against the week before, `pct` as a fraction);
- `families`, `us.states`, `companies` (top 10 by new jobs), `workMode.remoteShare`;
- `salary`: how many new jobs show pay (only some systems carry it);
- `h1b.share`: the share of new US jobs at employers with certified H-1B filings;
- `page`: the week's page on weavenly.app to link to; `weeks`: the headline numbers of recent weeks for trends.

Explain it in a few sentences: the headline, what changed, what matters for this person (their family, state,
visa). Link the page.

## Rules

- Send only search filters and company ids to the API. The profile stays local.
- Don't copy the index or the report in bulk; answer the person in front of you, and quote with a link to
  weavenly.app.
- Never present a guess as a fact about a company.
