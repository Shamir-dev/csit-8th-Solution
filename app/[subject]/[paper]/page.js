import Link from "next/link";
import { marked } from "marked";
import { papers } from "@/data/papers";
import { getPaperLinks } from "@/lib/cms";
import Ext from "@/components/Ext";
import { imagesFor } from "@/data/images";
import Figure from "@/components/Figure";

export const dynamicParams = false;
export const generateStaticParams = () =>
  Object.keys(papers).map((k) => { const [subject, paper] = k.split("/"); return { subject, paper }; });

export async function generateMetadata({ params }) {
  const { subject, paper } = await params;
  const p = papers[`${subject}/${paper}`];
  if (!p) return {};
  return {
    title: `${p.title} solved paper | CSIT 8th Sem Exam Assistant`,
    description: `Solved ${p.title} question paper with model answers by mark weightage.`,
  };
}

export default async function Paper({ params }) {
  const { subject, paper } = await params;
  const p = papers[`${subject}/${paper}`];
  let n = 0;
  const link = getPaperLinks(subject).find((x) => String(x.year) === paper);
  return (
    <>
      <Link href={`/${subject}`} className="muted text-sm">← Back to subject</Link>
      <h1 className="mt-2 text-3xl font-semibold">{p.title}</h1>
      <p className="muted">Full marks: 60 · Time: 3 hours</p>
      {p.note ? <p className="muted mt-2 text-sm">{p.note}</p> : null}
      {link ? <div className="mt-3 flex flex-wrap gap-2"><Ext href={link.pdf}>Question paper (PDF)</Ext><Ext href={link.youtube}>Watch video</Ext></div> : null}
      {p.sections.map((sec) => (
        <section key={sec.name} className="mt-8">
          <h2 className="text-xl font-semibold">{sec.name}</h2>
          <p className="muted mb-3 text-sm">{sec.rule}</p>
          <div className="grid gap-4">
            {sec.questions.map((q, qi) => (
              <article key={`${sec.name}-${qi}`} className="card">
                <div className="muted mb-1 text-sm">Q{++n} · {sec.marks} marks</div>
                <p className="font-medium">{q.text}</p>
                {q.answer ? (
                  <details className="mt-3">
                    <summary className="cursor-pointer font-medium" style={{ color: "var(--accent)" }}>Show solution</summary>
                    {imagesFor(q.text).map((im) => <Figure key={im.src} {...im} />)}
                    <div className="answer mt-3 border-t pt-3" style={{ borderColor: "var(--line)" }}
                      dangerouslySetInnerHTML={{ __html: marked.parse(q.answer, { breaks: true, gfm: true }) }} />
                  </details>
                ) : <p className="muted mt-2 text-sm">Solution not added yet.</p>}
              </article>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
