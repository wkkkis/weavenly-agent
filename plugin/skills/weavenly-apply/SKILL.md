---
name: weavenly-apply
description: Prepare and fill a job application on the employer's own site for the person, from their profile, and stop before submitting until they say yes. Use when they pick a job to apply to, or ask you to fill an application.
---

# Apply with Weavenly

You fill; the person decides. Nothing is submitted without their explicit "yes, submit" for that application.

## Before the form

1. Read `weavenly-profile.md` and the job (its `url` and `apply_url`, from `weavenly-find-jobs` or `get_job`).
2. Read the full posting on the employer's page. Check knock-out requirements (work authorization, location,
   years, licenses, clearance). If the person clearly doesn't qualify, say so and ask before going on.
3. Decide the résumé: their base résumé, or a version tailored with `weavenly-resume` for this job.
4. Draft answers to the posting's custom questions (why this company, a project, salary expectations) from
   facts in the profile only. Show them and let the person edit.

## Fill the form

If you can use a browser (your own, or one the person lends you):

- Open `apply_url` (or `url`). Fill each field from the profile and the approved answers.
- Upload the chosen résumé file.
- For voluntary self-identification (gender, race, veteran, disability), use the person's saved choice; if there
  is none, ask, and choose "decline to answer" only if they tell you to.
- If a question needs a fact the profile doesn't have, stop and ask. Don't guess.

If you can't use a browser, give the person a ready list instead: each field label with the value to paste,
the answers, and the résumé file.

## Stop before Submit

Before the last button (Submit, Apply, Send):

1. Show a summary: the job and link, every field you filled, every answer, the résumé file name, and anything you
   weren't sure about.
2. Ask: "Submit this application?" and wait.
3. Submit only after a clear yes for this application. A yes for one job is not a yes for the next.
4. If the person takes over the browser to review or submit, hand it over and wait.

## Never

- Create accounts or set passwords for the person. If the site needs a sign-in or a new account, hand the
  browser to the person for that step and continue after.
- Solve or bypass a CAPTCHA or any bot check. Hand it to the person.
- Invent or inflate facts, dates, titles, degrees, numbers or skills, or claim work authorization the person
  hasn't stated.
- Pay a fee, accept legal terms beyond the application's own consent, or send messages to recruiters without
  the person's yes.
- Apply in bulk. Each application is one job the person chose.

## After

Mark the job `applied` with the date in `weavenly-jobs.md`, and note the résumé version and anything to follow
up (a confirmation email, an assessment link).
