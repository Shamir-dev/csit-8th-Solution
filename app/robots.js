export const dynamic = "force-static";

// Set NEXT_PUBLIC_SITE_URL at build time to reference the sitemap.
const base = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/admin" },
    ...(base ? { sitemap: `${base}/sitemap.xml` } : {}),
  };
}
