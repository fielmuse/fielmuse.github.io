import { services, type Service } from "@/lib/data";
import SectionHeading from "./SectionHeading";

const iconPaths: Record<Service["icon"], string> = {
  bell: "M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 1 0-12 0v3.2a2 2 0 0 1-.6 1.4L4 17h5m6 0v1a3 3 0 1 1-6 0v-1m6 0H9",
  language:
    "M3 5h12M9 3v2m1.05 9.5A18.5 18.5 0 0 1 4 16m2.5-3.5c.8 1.4 2 2.6 3.5 3.5m4-3.5c-.8 1.4-2 2.6-3.5 3.5M13 21l4-10 4 10m-8.5-3.5h5",
  search: "M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0z",
  play: "M14.75 12.27a.75.75 0 0 1 0 1.46l-5.5 3.18A.75.75 0 0 1 8 16.25V9.75a.75.75 0 0 1 1.25-.66l5.5 3.18zM21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z",
};

function ServiceIcon({ icon }: { icon: Service["icon"] }) {
  return (
    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/15 text-accent">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
        aria-hidden
      >
        <path d={iconPaths[icon]} />
      </svg>
    </span>
  );
}

export default function WhatIDo() {
  return (
    <section id="what-i-do" className="scroll-mt-28 py-16">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading eyebrow="What I Do" title="Every Day, By His Side" />
        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-3xl border border-white/10 bg-navy-800/60 p-7 shadow-lg shadow-black/20 transition hover:border-accent/40"
            >
              <ServiceIcon icon={service.icon} />
              <h3 className="mt-4 text-lg font-bold text-white">
                {service.title}
              </h3>
              <p className="mt-2 leading-relaxed text-slate-300">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
