import fs from "fs";
import path from "path";

// Reads the JSON files that Decap CMS commits to the repository. Runs at build time only.
const readAll = (name) => {
  const dir = path.join(process.cwd(), "content", name);
  try {
    return fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => {
      try { return { slug: f.replace(/\.json$/, ""), ...JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")) }; }
      catch (e) { console.warn(`[cms] Skipping malformed content file content/${name}/${f}: ${e.message}`); return null; }
    }).filter(Boolean);
  } catch (e) { return []; }
};

export const getSubjects = () =>
  readAll("subjects")
    .map((s) => ({ ...s, units: Array.isArray(s.units) ? s.units : [] }))
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

export const getNotes = (subject) =>
  readAll("notes").filter((n) => n.subject === subject)
    .sort((a, b) => (Number(a.unit) || 0) - (Number(b.unit) || 0) || (a.order ?? 0) - (b.order ?? 0));

export const getPaperLinks = (subject) => readAll("papers").filter((p) => p.subject === subject);

// Only http(s) links and site-relative paths (uploads) are rendered as links.
// Protocol-relative URLs ("//host/...") are rejected.
export const safeUrl = (u) => (typeof u === "string" && /^(https?:\/\/|\/(?!\/))/.test(u.trim()) ? u.trim() : null);
