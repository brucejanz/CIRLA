# CIRLA

An archive of the Centre for Interdisciplinary Research in the Liberal Arts (CIRLA), Augustana University College, Camrose, Alberta, 1991-2002.

- `content/`: the text of each page, as plain HTML fragments taken from the Centre's old website. Edit these to change a page.
- `scripts/build.mjs`: turns `content/` into the site. Page names, notes and the home page text are set here.
- `links.json`: what the December 2026 link check found for each outside link that had moved (`now`), survives only as an Internet Archive copy (`copy`) or has neither (`gone`).
- `assets/`: posters, the Dianoia cover, styles, fonts and search.
- `docs/`: the finished site. Rebuilt each time, so don't edit it by hand.

To rebuild: `npm run build` (nothing to install).
To publish: Settings > Pages > Deploy from a branch > `main`, folder `/docs`.

The original wording is kept, apart from small fixes. Participants' email addresses, phone numbers, registration forms and budgets from the old files are left out, and the longer papers some presenters posted in 2002 are represented by their abstracts only.
