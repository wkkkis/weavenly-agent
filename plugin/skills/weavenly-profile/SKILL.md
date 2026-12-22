---
name: weavenly-profile
description: Build or update the person's job-search profile (target roles, level, skills, places, work authorization, pay, deal-breakers, application answers) in a local file, by talking with them. Use before searching or applying for jobs, or when they say their situation or preferences changed.
---

# Weavenly profile

The profile is what the other Weavenly skills work from: `weavenly-find-jobs` turns it into searches and judges
relevance with it, `weavenly-apply` fills applications from it, `weavenly-resume` writes résumés from it.

**It stays with the person.** Keep it in a file they own, `weavenly-profile.md`, in the working folder (or where
they ask). Never send it, or any part of it beyond search filters, to Weavenly or any other service. Weavenly's
API only ever sees filters such as `q=backend engineer&country=US`.

## Start

1. Look for an existing `weavenly-profile.md`. If there is one, read it, show a short summary and ask what changed.
2. Ask for a résumé or LinkedIn export if they have one, and read it first: it answers most questions, so you
   ask only for what is missing.
3. Ask the rest in a few short rounds, not one long form. Offer choices where you can.

## What to learn

Only what the person chooses to share. Leave a field empty rather than guess.

- **Target roles**: two to five titles they would apply for, and titles to avoid.
- **Level and experience**: junior / mid / senior / staff / manager, years in the field.
- **Skills**: the ones they want to use, the ones they have but don't want to lead with.
- **Places**: countries, states or cities; remote, hybrid or on-site; willing to relocate.
- **Work authorization**: where they can work without sponsorship; whether they need a visa (for the US: H-1B
  sponsorship or transfer, OPT/STEM OPT, green card). This decides the `h1b` filter and which jobs to skip.
- **Pay**: the lowest yearly base they would take and its currency.
- **Companies and industries**: wanted, unwanted, size, stage.
- **Deal-breakers**: anything that rules a job out.
- **Application answers** they agree to reuse: full name, email, phone, city, links (LinkedIn, GitHub,
  portfolio), earliest start date, notice period, and their choices for voluntary self-identification
  questions (they may choose "decline to answer" for all of them; never assume).

## Write the file

Show the whole profile before saving and save only after they confirm. Use this shape so the other skills can
read it:

```markdown
# Job-search profile
Updated: YYYY-MM-DD

## Looking for
- Roles: …
- Not: …
- Level: … (N years)
- Places: … | Work mode: remote, hybrid | Relocate: yes/no
- Work authorization: … | Needs sponsorship: yes/no (H-1B transfer, …)
- Pay floor: 150000 USD a year
- Companies / industries: … | Avoid: …
- Deal-breakers: …

## Skills
- Lead with: …
- Also: …

## Background
Short facts from the résumé: roles, employers, dates, results with numbers, education, certifications.

## Application answers
- Name: … | Email: … | Phone: … | City: …
- Links: …
- Start: … | Notice: …
- Self-identification: decline to answer (or their own choices)
```

## Rules

- Never invent or round up facts: titles, dates, degrees, numbers, skills. Ask when unsure.
- Keep sensitive details (visa status, salary, self-identification) out of anything shared unless the person
  asks; they are for filling the person's own applications.
- If they ask to delete the profile, delete the file and say so.
