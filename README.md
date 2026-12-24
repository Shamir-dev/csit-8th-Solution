# CSIT Exam Assistant

A free exam-prep site (notes, syllabus, solved papers) for Advanced Database, Cloud Computing and GIS, with an admin panel at `/admin`.

## 1. Run on your computer
1. Install Node.js 20 or newer.
2. Open this folder in a terminal.
3. Run `npm install`
4. Run `npm run dev`, then open http://localhost:3000

Try the admin locally: open a second terminal and run `npm run cms`, then open http://localhost:3000/admin/index.html (changes are saved to your local files).

## 2. Deploy (free, on Netlify)
1. Upload this folder to a **private GitHub repository**.
2. Open `public/admin/config.yml` and replace `YOUR-GITHUB-USERNAME/YOUR-REPOSITORY` (and `branch` if it is not `main`). Commit.
3. On Netlify: Add new site, Import from Git, pick the repository. Settings come from `netlify.toml`, so just click Deploy.
4. Admin login, one time only:
   - GitHub, Settings, Developer settings, OAuth Apps, New OAuth App. Homepage URL: your Netlify address. Callback URL: `https://api.netlify.com/auth/done`.
   - Netlify, Site configuration, Access and security, OAuth, Install provider, GitHub. Paste the Client ID and Client Secret.
5. Open `https://your-site.netlify.app/admin` and choose Login with GitHub.

## 3. How it works
- **Website:** Next.js, built into plain static pages. No database and no server.
- **Content you edit in /admin:** subjects, syllabus units, notes (PDF and YouTube links), question paper PDFs. Saved as JSON files in `content/`.
- **Publish:** the admin commits to GitHub and Netlify rebuilds the site (1 to 2 minutes).
- **Written solutions and diagrams:** in `data/` and `public/images/` (edited in code, not in the admin).
- **Security:** only GitHub accounts with write access to the repository can log in. Keep the repository private, add no other collaborators and turn on GitHub two-factor login. Uploaded PDFs are public.
- **Do not rename** a subject's file in `content/subjects/` (the name is its web address); change the display name instead.
- **Developer notes:** see the `docs/` folder.
