# Deploying the CSIT Exam Assistant

The site is a static Next.js export (`output: "export"`), so it can be hosted for free.

## Check locally first
1. `npm install`
2. `npm run build` (must finish with no error; it creates the `out/` folder)
3. `npm run dev` to preview at http://localhost:3000

## Option 1: Vercel (easiest)
1. Put the project in a GitHub repository (do not upload `node_modules` or `.next`).
2. On vercel.com choose Add New, Project, import the repository.
3. Keep the defaults (framework Next.js, build command `next build`) and click Deploy.
4. The site gets a free `*.vercel.app` address. Add your own domain later in Project Settings.

## Option 2: Netlify
1. Connect the GitHub repository.
2. Build command: `npm run build`. Publish directory: `out`.

## Option 3: GitHub Pages (needs a small change)
GitHub Pages serves the site under `/<repository-name>/`. Add `basePath: "/<repository-name>"` and `images: { unoptimized: true }` to `next.config.mjs`, and write the SVG paths in `data/images.js` with the same prefix.

## Quality check any time
`npx tsx audit.mts` lists answered questions per paper and any answer below the word minimum.
