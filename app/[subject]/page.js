import Link from "next/link";
import { subjects, years } from "@/data/subjects";
import { papers } from "@/data/papers";
import { accents } from "@/data/theme";
import { Arrow } from "@/components/Icons";

export const dynamicParams = false;
export const generateStaticParams = () => subjects.map((s) => ({ subject: s.slug }));

export default async function Subject({ params }) {
  const { subject } = await params;
  const s = subjects.find((x) => x.slug === subject);
  const list = years.filter((y) => !["2078", "2075"].includes(y.id) || papers[`${subject}/${y.id}`]);
  return (
    <div style={{ "--c": accents[subject] }}>
      <Link href="/" className="muted text-sm">← All subjects</Link>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <h1 className="text-4xl font-bold tracking-tight">{s.name}</h1>
        <span className="chip">{s.code}</span>
      </div>
      <p className="muted mt-1">{s.marks} · {s.credit}</p>

      <h2 className="mb-3 mt-10 text-xl font-semibold">Question papers</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((y) => papers[`${subject}/${y.id}`] ? (
          <Link key={y.id} href={`/${subject}/${y.id}`} className="card flex items-center justify-between font-medium">
            {y.label}<span className="go" style={{ width: 32, height: 32 }}><Arrow size={16} /></span>
          </Link>
        ) : (
          <div key={y.id} className="card muted">{y.label} · not added yet</div>
        ))}
      </div>

      <h2 className="mb-3 mt-10 text-xl font-semibold">Syllabus</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {s.units.map((u, i) => (
          <div key={u.title} className="card">
            <div className="muted text-sm">Unit {i + 1} · {u.hrs} hrs</div>
            <div className="font-semibold">{u.title}</div>
            <p className="muted mt-2 text-sm">{u.topics}</p>
          </div>
        ))}
      </div>

      <h2 className="mb-3 mt-10 text-xl font-semibold">Notes</h2>
      <div className="card muted">Notes are not added yet.</div>
    </div>
  );
}
