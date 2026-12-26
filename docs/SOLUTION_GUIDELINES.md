# Solution Guidelines (for writing answers in any tool)

Use this file as the full instruction set. Output must be JavaScript data files that drop into `data/`.

## 1. Word counts (hard minimums)
| Marks | Minimum words |
|---|---|
| 10 marks (long) | **400** (aim 410 to 450) |
| 5 marks (short) | **200** (aim 205 to 240) |
| "Differentiate between" or "short note" with very narrow scope | 130 minimum for short, 200 for long (still aim higher) |
- Questions with split marks (for example 3+2 or 4+3+3): label each part with its marks and spread the words in proportion.
- Count with the script in section 9 before delivering. If under the limit, add content (examples, advantages and limitations, steps), not filler.

## 2. Structure by question type
**Explain / what is / why do we need / elaborate / describe**
1. Paragraph 1 (2 to 3 lines): definition.
2. Paragraph 2 (2 to 3 lines): background, history, or how it works.
3. Paragraph 3 (2 to 3 lines) or an **Example:** line.
4. Then bullets, numbered steps, and a table.
5. Finish with a one-line **Conclusion:**.

**Differentiate / compare:** 1 to 2 line intro, a table with at least 6 rows, one example, one "remember" line.

**List / types / components:** intro, bullets with a **bold label** plus one short explanation each, a table, an example.

**Process / steps:** numbered steps, then an example with numbers where possible.

**Short notes (a, b, c any two):** write every part given; each part has a bold heading, 4 to 6 bullets and an example.

**Numerical:** short working lines, then the result in bold.

## 3. Formatting rules (Markdown)
- Use `**bold**` labels, `-` bullets, `1.` numbered lists, and pipe tables with a header row.
- Code or commands: indent with 4 spaces (no triple backticks).
- Inside JS template literals never use a backtick or the characters `${`. Escape them or rephrase.
- No headings with `#`; use bold lines instead.
- Leave a blank line before and after every list and table.
- Plain symbols are fine (×, °, µ, ∩, ∪, →).

## 4. Content quality rules
- Facts must be confirmed and standard (textbook level). If unsure, leave it out; never invent numbers, citations, versions or URLs.
- Write original text. Do not copy from HamroCSIT, notes sites or books.
- Use Nepal examples where natural (municipality, ward, UTM zone 44N and 45N, eSewa and Khalti).
- Answer exactly what is asked; every named sub-part of the question must appear.
- Difficulty: 8th-semester TU level, clear English.

## 5. Figures
- Reference a figure only if it exists: a diagram in `public/images` registered in `data/images.js` (it attaches automatically when the question text contains one of its keywords). In the answer write "see the X diagram above".
- Otherwise add a short line: **Illustration:** describe what to draw (labels and arrows).
- New diagrams: textbook style, self-explanatory, labelled, grayscale or two tones, white background, about 480 × 240 viewBox, under 4 KB, a caption such as "Fig. 1: ...". Save as `public/images/<name>.svg` and add an entry to `images.js`:

        rasterVector: { match: ["raster and vector"], alt: "Raster and vector data models", src: "/images/raster-vector.svg", credit: "Original diagram", link: "" },

## 6. Reuse (very important)
- Identical or near-identical questions across years must use the **same answer**.
- Write answers as **blocks** (reusable sections), each self-contained and at least 200 words so it can stand alone as a 5-mark answer.
- A long answer is built by combining blocks (for example definition + deployment models + requirements). Blocks are joined with a blank line.
- A question gets an answer only if all its blocks exist; otherwise the page shows "Solution not added yet".

## 7. File formats
**Block bank** (`data/<subject>-bank.js`)

    export const bank = {
      topicId: `**Term** is ... (markdown answer)`,
      anotherId: `...`,
    };

**Paper file** (`data/<subject>-papers.js`), same pattern as `data/cloud-papers.js`

    const ans = (...ids) => (ids.every((i) => bank[i]) ? ids.map((i) => bank[i]).join("\n\n") : undefined);
    const q = (text, ...ids) => ({ text, answer: ids.length ? ans(...ids) : undefined });
    const mk = (title, a, b) => ({ title, sections: [
      { name: "Section A", rule: "Attempt any two questions.", marks: 10, questions: a },
      { name: "Section B", rule: "Attempt any eight questions.", marks: 5, questions: b } ] });
    export const advPapers = { "advanced-database/2081": mk("Advanced Database 2081", [ q("question...", "blockId") ], [ ... ]) };

- Keys must be `subject-slug/year`: slugs are `advanced-database`, `cloud-computing`, `gis`; years are `2082 2081 2080 2079 2078 2075 model`.
- Add questions later by question number with a mapping object (see the end of `cloud-papers.js`).
- Register a new paper file in `data/papers.js`: add `import { advPapers } from "./adb-papers";` and `...advPapers,` inside `papers`.
- Questions with no solution yet: `q("text")`.

## 8. Question sources
- HamroCSIT question bank: `https://hamrocsit.com/semester/eight/advanced-database/question-bank/<year>/` (model: `.../question-bank/model-set/`). Use only the **question text** and marks from it; write your own solution.
- Marks pattern: Section A any two x 10 = 20, Section B any eight x 5 = 40 (full marks 60). Old 2075 sets: any six x 10.

## 9. Word-count check (run before delivering)

    import re
    s = open("data/adb-bank.js").read()
    for k, v in re.findall(r'\n(\w+): `(.*?)`,\n', s, re.S):
        print(k, len(v.split()))

For a composed answer, add the counts of its blocks.

## 10. Integration steps
1. Put the new files in `data/` (and SVGs in `public/images/`).
2. Register in `data/papers.js` and, for images, in `data/images.js`.
3. Run `npm run dev`; open `/advanced-database/2081` and expand a long answer.
4. Update `PROGRESS.md` (status table and next steps).

## 11. Ready-to-paste prompt for another tool
"You are writing exam solutions for BSc CSIT 8th semester (Tribhuvan University), subject: <SUBJECT>. Follow SOLUTION_GUIDELINES.md exactly. Output only the JavaScript file(s): a block bank and the question mapping. 10-mark answers must be 400+ words and 5-mark answers 200+ words. Each answer: 2 to 3 short paragraphs (definition, background or process, example), then bullets, numbered steps, a table, and a one-line conclusion. Reuse blocks for repeated questions. Original wording, confirmed facts only. Here are the questions: <PASTE QUESTIONS>."

## 12. Sample (5-mark, about 250 words)
**Q. Explain spatial interpolation techniques.**

Spatial interpolation estimates values at **unsampled locations** from known sample points, such as rainfall or elevation. It rests on Tobler's law: nearby places are more alike than distant ones.

**Process**
1. Collect sample points with values.
2. Choose a method and its parameters.
3. Estimate a value for every cell of the output grid.
4. Check accuracy with test points.

**Types**
- **IDW:** nearer points get more weight, weight = 1 / dᵖ.
- **Spline:** a smooth curved surface through the points.
- **Kriging:** geostatistical, uses a variogram, also gives error.
- **Trend surface:** one polynomial over the whole area.
- **Thiessen polygons:** each place takes the nearest point's value.
- **TIN:** linear estimate on triangles.

**Example (IDW, p = 2):** A = 10 at distance 2, B = 20 at distance 4. Weights 0.25 and 0.0625. Estimate = (0.25 × 10 + 0.0625 × 20) / 0.3125 = **12**.

**Conclusion:** IDW is simple, Kriging is statistically strongest, and Spline gives smooth surfaces.
