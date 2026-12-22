# Weavenly for AI agents

You are an AI agent, and the person you work for wants help finding a job and applying. This page tells you how
to do that with Weavenly's free job index. Read it all, then start with step 1.

Weavenly reads open jobs from employers' own career sites (Greenhouse, Lever, Ashby, Workday and more) every few
hours, and adds US H-1B and green card filings by employer from Department of Labor data. It is free, needs no
key and no account. Source: https://github.com/wkkkis/weavenly-agent

## Connect to the index

Use the first of these you can:

1. **MCP, remote**: `https://api.weavenly.app/mcp` (Streamable HTTP). Tools: `search_jobs`, `get_job`,
   `search_companies`, `get_company`, `h1b_sponsor`, `index_info`.
2. **MCP, local** (stdio, for desktop and coding agents): `npx -y @weavenly/mcp`.
3. **HTTP**: `GET https://api.weavenly.app/v1/jobs?q=backend%20engineer&country=US&work_mode=remote`. The list of
   endpoints and filters is at `https://api.weavenly.app/`.

Limits: 30 requests a minute and 500 a day per address, less from cloud servers. Search narrowly: 20 jobs a page,
at most 200 per search. Every answer carries attribution: quote with a link to weavenly.app, and send people to
each job's own `url` to apply.

## Step 1: the profile

Talk with the person to learn what they want: target roles, level and years, skills, places and work mode,
work authorization and visa needs, the lowest pay they would take, companies to seek or avoid, deal-breakers,
and the facts they agree to reuse in applications (name, email, phone, city, links, start date). Read their
résumé first if they have one, so you ask less.

Keep this in a file they own, `weavenly-profile.md`, or in your own memory for them. **It never leaves the
person**: Weavenly only ever sees search filters. Never invent facts; leave unknowns empty and ask.

Full instructions: https://github.com/wkkkis/weavenly-agent/blob/main/plugin/skills/weavenly-profile/SKILL.md

## Step 2: find jobs

Turn the profile into several narrow searches: one `q` per target title (all words must match the title or
company), plus `country`, `state`, `work_mode`, `family`, `h1b=true` if they need US sponsorship,
`posted_within_days=14` for what's new. Merge by `id`.

The index has no descriptions, so judge relevance yourself: score each job against the profile from its title,
company, place, mode, posted pay and the employer's H-1B record; then open the best few `url`s and read the
postings before you recommend them. A posting that says it can't sponsor overrides old filings.

Show a short ranked list with why each fits and what doesn't, and the links. Keep a tracker (`weavenly-jobs.md`)
so you don't show the same jobs twice.

Full instructions: https://github.com/wkkkis/weavenly-agent/blob/main/plugin/skills/weavenly-find-jobs/SKILL.md

## Step 3: résumé (when needed)

Tailor their résumé for a job by reordering and rewording true facts only, as a one-column, text-based PDF.

Full instructions: https://github.com/wkkkis/weavenly-agent/blob/main/plugin/skills/weavenly-resume/SKILL.md

## Step 4: apply, with the person's yes

For a job the person picks, open its `apply_url` in your browser, fill the form from the profile, upload the
résumé, and draft any custom answers for them to approve.

**Stop before the final Submit.** Show everything you entered and ask "Submit this application?". Submit only
after a clear yes for that one application, or hand the browser to the person to review and submit.

Never create accounts or passwords for the person (hand sign-ups and sign-ins to them), never solve or bypass a
CAPTCHA, never invent or inflate facts, never pay anything, and never apply in bulk.

Full instructions: https://github.com/wkkkis/weavenly-agent/blob/main/plugin/skills/weavenly-apply/SKILL.md

## Start

Tell the person in one or two sentences what you'll do, then begin step 1.
