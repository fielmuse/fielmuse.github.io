import { channel } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Channel() {
  return (
    <section id="channel" className="scroll-mt-28 py-16">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading eyebrow={channel.eyebrow} title={channel.title} />
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-navy-800/60 p-8 text-center shadow-lg shadow-black/20 sm:p-10">
          <div
            aria-hidden
            className="blaugrana-stripe absolute inset-x-0 top-0 h-1.5"
          />
          <p className="text-2xl font-extrabold text-white">
            {channel.handle}
          </p>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-300">
            {channel.description}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {channel.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-navy-900/70 px-6 py-4"
              >
                <p className="text-lg font-bold text-accent-soft">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs tracking-widest text-slate-400 uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <a
            href={channel.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-block rounded-full bg-accent px-7 py-3 text-sm font-semibold text-navy-950 transition hover:bg-accent-soft"
          >
            Subscribe on YouTube
          </a>
        </div>
      </div>
    </section>
  );
}
