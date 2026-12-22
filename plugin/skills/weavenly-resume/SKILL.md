---
name: weavenly-resume
description: Write or tailor the person's résumé as an ATS-friendly PDF from their profile and existing résumé, truthfully, optionally for one job posting. Use when they need a résumé, a version for a specific job, or a PDF for an application.
---

# Résumé with Weavenly

## Inputs

- `weavenly-profile.md` and the person's current résumé (ask for the file if it isn't in the profile).
- Optionally one job: read its posting on the employer's page (`url`).

## Write

- **True above all.** Use only facts from the profile and the résumé. Reword, reorder and cut; never add a
  skill, title, date, employer, degree or number the person hasn't given. If the job asks for something they
  have but didn't mention, ask them.
- **For a job**: lead with the experience that matches its requirements, use the posting's words for skills the
  person really has, and drop what doesn't help. Keep the original's facts.
- **Shape**: one page for under 10 years of experience, two at most. Contact line (name, city, email, phone,
  links), a two-line summary, experience with results and numbers, skills, education.
- **ATS-friendly**: one column, standard headings (Experience, Skills, Education), plain fonts, no tables, text
  boxes, images, icons or headers/footers holding content, dates as "Jan 2023 – Present", a text-based PDF.

## Make the PDF

Use what you have, in this order:

1. HTML with simple CSS, printed to PDF by a headless browser (Chromium, Playwright, Puppeteer).
2. Markdown through `pandoc` to PDF.
3. A PDF library (Python `reportlab`, `weasyprint`; Node `pdfkit`).

Check the result: open it or extract its text and confirm every line reads in order and nothing is cut off.

Name it `First-Last-Company-Role.pdf` (or `First-Last-Resume.pdf` for the base version) and save it next to the
profile.

## Show the person

The PDF, and for a tailored version a short list of what changed from their base résumé and why. Ask before using
it in an application.
