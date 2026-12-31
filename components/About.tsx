import { about } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="scroll-mt-28 py-16">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading eyebrow={about.eyebrow} title={about.title} />
        <div className="rounded-3xl border border-white/10 bg-navy-800/60 p-8 shadow-lg shadow-black/20">
          {about.paragraphs.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="mb-4 leading-relaxed text-slate-300 last:mb-0"
            >
              {paragraph}
            </p>
          ))}
          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            {about.facts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-2xl border border-white/10 bg-navy-900/70 px-5 py-4"
              >
                <dt className="text-xs font-semibold tracking-widest text-accent uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-1 font-medium text-white">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
