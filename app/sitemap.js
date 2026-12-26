import { subjects } from "@/data/subjects";
import { papers } from "@/data/papers";

export const dynamic = "force-static";

// Set NEXT_PUBLIC_SITE_URL (e.g. https://your-site.netlify.app) at build time
// to emit absolute sitemap URLs. Without it, an empty sitemap is generated.
const base = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");

export default function sitemap() {
  if (!base) return [];
  const urls = ["", ...subjects.map((s) => `/${s.slug}`)];
  for (const slug of subjects.map((s) => s.slug)) {
    for (const key of Object.keys(papers)) {
      if (key.startsWith(`${slug}/`)) urls.push(`/${key}`);
    }
  }
  return urls.map((u) => ({ url: `${base}${u}`, changeFrequency: "monthly", priority: u === "" ? 1 : 0.8 }));
}
