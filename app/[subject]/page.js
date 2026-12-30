import Link from "next/link";
import { marked } from "marked";
import { subjects, years } from "@/data/subjects";
import { papers } from "@/data/papers";
import { accentFor } from "@/data/theme";
import { Arrow } from "@/components/Icons";
import Ext from "@/components/Ext";
import { getNotes, getPaperLinks, safeUrl } from "@/lib/cms";

export const dynamicParams = false;
export const generateStaticParams = () => subjects.map((s) => ({ subject: s.slug }));

export default async function Subject({ params }) {
  const { subject } = await params;
  const s = subjects.find((x) => x.slug === subject);
  const notes = getNotes(subject);
  const extraPapers = getPaperLinks(subject).filter((p) => !papers[`${subject}/${p.year}`]);
<<<<<<< HEAD
  const list = years.filter((y) => !["2078", "2076", "2075"].includes(y.id) || papers[`${subject}/${y.id}`]);
=======
  const list = years.filter((y) => !["2078", "2075"].includes(y.id) || papers[`${subject}/${y.id}`]);
>>>>>>> origin/main
  return (
    <div style={{ "--c": accentFor(subject) }}>
      <Link href="/" className="muted text-sm">← All subjects</Link>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{s.name}</h1>
        <span className="chip">{s.code}</span>
      </div>
      <p className="muted mt-1">{[s.marks, s.credit].filter(Boolean).join(" · ")}</p>
      {s.description ? <p className="mt-3 max-w-3xl">{s.description}</p> : null}
      {s.details ? <div className="answer mt-2 max-w-3xl" dangerouslySetInnerHTML={{ __html: marked.parse(s.details).replaceAll("<table>", '<div class="table-scroll"><table>').replaceAll("</table>", "</table></div>") }} /> : null}

      <nav aria-label="Subject sections" className="mt-6 flex flex-wrap gap-2">
        <a className="pill" href="#question-papers">Question papers</a>
        <a className="pill" href="#syllabus">Syllabus</a>
        <a className="pill" href="#notes">Notes</a>
      </nav>

      <h2 id="question-papers" className="mb-3 mt-10 text-xl font-semibold">Question papers</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((y) => papers[`${subject}/${y.id}`] ? (
          <Link key={y.id} href={`/${subject}/${y.id}`} className="card flex items-center justify-between font-medium">
            {y.label}<span className="go" style={{ width: 32, height: 32 }}><Arrow size={16} /></span>
          </Link>
        ) : (
          <div key={y.id} className="card muted">{y.label} · not added yet</div>
        ))}
        {extraPapers.map((p) => safeUrl(p.pdf) ? (
          <a key={p.slug} href={safeUrl(p.pdf)} target="_blank" rel="noopener noreferrer" className="card flex items-center justify-between font-medium">
            {p.label || `${p.year} paper`} <span className="chip">PDF</span>
          </a>
        ) : null)}
      </div>

      <h2 id="syllabus" className="mb-3 mt-10 text-xl font-semibold">Syllabus</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {s.units.map((u, i) => (
          <div key={`${u.title}-${i}`} className="card">
            <div className="muted text-sm">Unit {i + 1}{u.hrs ? ` · ${u.hrs} hrs` : ""}</div>
            <div className="font-semibold">{u.title}</div>
            {u.topics ? <p className="muted mt-2 text-sm">{u.topics}</p> : null}
            <div className="mt-3 flex flex-wrap gap-2"><Ext href={u.youtube}>Watch video</Ext></div>
          </div>
        ))}
      </div>

      <h2 id="notes" className="mb-3 mt-10 text-xl font-semibold">Notes</h2>
      {notes.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {notes.map((n) => (
            <div key={n.slug} className="card">
              {n.unit ? <div className="muted text-sm">Unit {n.unit}</div> : null}
              <div className="font-semibold">{n.title}</div>
              {n.description ? <p className="muted mt-2 text-sm">{n.description}</p> : null}
              <div className="mt-3 flex flex-wrap gap-2"><Ext href={n.pdf}>Open PDF</Ext><Ext href={n.youtube}>Watch video</Ext></div>
            </div>
          ))}
        </div>
      ) : <div className="card muted">Notes are not added yet.</div>}
    </div>
  );
}
