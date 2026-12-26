# Contributing

Thanks for helping improve CSIT 8th semester exam prep. Contributions via pull requests are welcome.

## Run it locally

Requires Node.js 20+.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (static export to out/)
npm run audit      # check every question has an answer meeting the word minimums
```

CI runs the build and audit on every pull request — please make sure both pass.

## Fixes and improvements

1. Fork the repo and create a branch named like `fix/<issue>-<short-name>`.
2. Make the smallest change that fixes the issue; reference it as `Fixes #<issue-number>` in the PR.
3. Push and open a pull request against `main`.

## Adding or fixing solutions

Follow [SOLUTION_GUIDELINES.md](SOLUTION_GUIDELINES.md) exactly: original wording (never copy from HamroCSIT or other sites), 200+ words for 5-mark and 400+ for 10-mark answers, reusable answer blocks in `data/<subject>-bank.js`, and run `npm run audit` before submitting. New diagrams go in `public/images/` and must be registered in `data/images.js` (see guideline §5).

## Content via the admin panel

Subjects, notes and paper PDFs are edited through Decap CMS at `/admin` (see README). Code/data changes to written solutions and diagrams are made in `data/` and `public/images/`.
