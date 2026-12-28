import Link from "next/link";
import { subjects } from "@/data/subjects";
import { accentFor } from "@/data/theme";
import { DbIcon, CloudIcon, GlobeIcon, DssIcon, Arrow, Doc, Hero } from "@/components/Icons";

const icons = { "advanced-database": DbIcon, "cloud-computing": CloudIcon, gis: GlobeIcon, "decision-support-system-and-expert-system": DssIcon };

export default function Home() {
  return (
    <section className="relative pt-4">
      <div className="pointer-events-none absolute right-0 top-0 hidden w-72 md:block"><Hero /></div>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Pick a <span style={{ color: "var(--accent)" }}>subject</span></h1>
      <div className="mt-2 h-1 w-16 rounded" style={{ background: "var(--accent)" }} />
      <p className="muted mt-4 text-lg">Choose a subject to view notes and study materials.</p>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {subjects.map((s) => {
          const Icon = icons[s.slug] || DbIcon;
          return (
            <Link key={s.slug} href={`/${s.slug}`} className="sub-card" style={{ "--c": accentFor(s.slug) }}>
              <span className="ico"><Icon /></span>
              <span className="chip mt-4 self-start">{s.code}</span>
              <div className="mt-3 text-2xl font-semibold leading-snug">{s.name}</div>
              <div className="mt-auto flex items-end justify-between pt-6">
                <div className="meta"><span><Doc />{s.units.length} units</span>·<span><Doc />Papers</span>·<span><Doc />Notes</span></div>
                <span className="go"><Arrow /></span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
