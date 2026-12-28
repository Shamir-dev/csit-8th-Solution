# CSIT 8th Sem Exam Assistant: Progress File

Last updated: 22 Dec 2026. Keep this file in the project root. Upload it (with only the files being changed) to any new chat or tool.

## 1. Project
- Free HamroCSIT-style site for CSIT 8th semester: **Advanced Database (CSC461), Introduction to Cloud Computing (CSC467), Geographical Information System (CSC468)**.
- Per subject: syllabus, notes (not added yet), 1 model set + 5 exam sets with solutions written by mark weightage.
- Stack: Next.js 15 (static export, app router) + Tailwind v4. Answers are Markdown inside JS data files, rendered with `marked`.
- UI (approved): card layout, white and dark theme only (toggle), content width 78% of the browser (94% on phones), answers open under "Show solution".

## 2. Setup (Windows)
1. Open the folder that contains `package.json` (not a parent folder).
2. `npm install`
3. `npm run dev`, then open http://localhost:3000
- package.json versions: next 15.5.31, react / react-dom 19.1.10, marked 15.0.12, tailwindcss and @tailwindcss/postcss 4.1.13.
- The whole project has not been build-tested by Claude. If an error shows, paste it into the chat.

## 3. File map
```
app/layout.js                      header, theme toggle, width
app/page.js                        home: subject cards
app/[subject]/page.js              subject page: papers, syllabus, notes
app/[subject]/[paper]/page.js      paper page: question cards, markdown answers, images, note
components/ThemeToggle.js, Figure.js
data/subjects.js                   subjects, syllabus units, list of years (model, 2082..2078, 2075)
data/papers.js                     merges all papers (ADB 2082 + gisPapers + oldPapers + cloudPapers)
data/images.js                     concept images, matched by keywords in question text
data/gis.js + gis-long, gis-short, gis-2078, gis-2079, gis-2080, gis-2081, gis-model
data/old-papers.js                 2075 sets (ADB, Cloud), questions reconstructed
data/cloud-papers.js               all Cloud papers, answers built from blocks
data/cloud-bank.js, cloud-bank2.js, cloud-bank3.js    shared Cloud answer blocks
public/images/*.svg                9 original diagrams
```

## 4. Status

| Subject | Paper | Questions | Answers |
|---|---|---|---|
| GIS | Model, 2082, 2081, 2080, 2079, 2078 | Loaded | **All done** (word rules met) |
| Cloud | 2082, 2081, 2080, 2079, Model | Loaded | **All done** via blocks |
| Cloud | 2075 | Loaded (wording reconstructed) | **All done** (Q10 = Aneka + distributed cloud architecture) |
| Advanced DB | 2082, 2081, 2080, 2079, Model, 2075 | **All loaded** | Partly done: see section 9 |

- Notes: not added for any subject (user will upload their notes).
- Diagrams: 9 done (raster-vector, projection, remote-sensing, gps, overlay, service-models, hypervisor, mapreduce, cap). Missing: topology, and everything for Advanced DB. User wants textbook-style, self-explanatory, labelled figures; redraw planned.
- Not started: search, notes pages, deployment (Vercel or GitHub Pages).

## 5. Next steps (in order)
1. **Advanced DB papers:** fetch questions for 2081, 2080, 2079 and the model set from `hamrocsit.com/semester/eight/advanced-database/question-bank/<year>/` (model: `.../question-bank/model-set/`). Create `data/adb-papers.js` (same pattern as `cloud-papers.js`).
2. **Advanced DB answers:** build `data/adb-bank*.js` blocks and map them (see SOLUTION_GUIDELINES.md). Replace the weak ADB 2082 Q1 and Q5 answers.
3. Answer ADB 2075 (old curriculum) and Cloud 2075 Q10.
4. Textbook-style diagrams for ADB (ER/EER, distributed DB, CAP exists, OODB, query tree, active DB) and topology; update `data/images.js`.
5. Add notes, then search, then deploy.

## 6. Decisions and rules agreed with the user
- Both old sets are named **2075** (Cloud source text also mentions 2071; ADB source has no date).
- 2075 question wording is reconstructed from topic summaries; pages show a note saying so.
- Answer length: 10 marks 400+ words, 5 marks 200+ words; "differentiate between" answers may be shorter (130+ short, 200+ long).
- Style: balanced 2 to 3 short paragraphs (definition, background or process, example) plus bullets, steps, tables, short conclusion. Reuse the same answer and figure for repeated questions.
- Only changed files are sent from now on, not the whole project.

## 7. Known issues and cautions
- GIS code: the booklet and HamroCSIT say CSC468; the user's older notes say CSC482. Check the syllabus.
- ADB 2075 contains topics outside today's CSC461 syllabus (UMI, SOAP, mobile computing).
- Open-web images are not used (copyright, broken links). Images are original SVGs in `public/images`.
- Do not copy text from HamroCSIT or other sites. Questions are exam questions; every answer must be original.

## 8. Reuse index (Cloud)
Blocks: def, evolution, advantages, services, deploy, req, virt, hyper, mapred, threadtask (bank 1); secissues, secarch, secmech, secmon, secdataapp, secvm, secaas, soa, loose, loadbal, aneka, ec2, s3, appengine (bank 2); azure, azurestore, azureshell, appbiz, appsci, ecg, props, challenges, adoption, paas, gridcloud, elasticip, soaplan, msp, nids, disaster, trust (bank 3).
- ADB: data/adb-papers.js (all 6 sets, refs to block ids), data/adb-bank.js (8 blocks written: heur qopt frag cap nosql aggr specgen speccons), ADB_BLOCK_SPEC.md lists all 46 blocks still needed. papers.js now imports adbPapers (overrides old ADB 2082 and 2075).

## 9. Final status (23 Dec 2026)
- **Build passes** (`next build`). Audit (`npx tsx audit.mts`): **216 of 216 questions answered, none below the word minimum.**
- Papers: GIS 7 (model, 2082, 2081, 2080, 2079, 2078, 2075), Cloud 6 (model, 2082 to 2079, 2075), Advanced DB 6 (model, 2082 to 2079, 2075), Decision Support System and Expert System (CSC469) 2 (2080, model/2079). Audit total now 240 questions.
- UI: dark "elegant" theme by default (matches the mock-up), white theme via the toggle, subject cards with accent colours (blue, green, orange), 78% width.
- Deployment guide: `DEPLOY.md`.
- Cautions: the 2075 sets for Advanced DB and Cloud use reconstructed question wording; "UMI" in ADB 2075 Q1 is unconfirmed (the answer says to check the original paper); GIS course code is CSC468 on TU papers but CSC482 in the user's mock-up.
- Still open (optional): Advanced DB and topology diagrams, textbook-style redraw of diagrams, notes (user uploads), search.
