import Image from "next/image";
import { site } from "@/lib/data";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-20">
      {/* soft sky-blue glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl"
      />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
        <div className="relative">
          <Image
            src="/fiel.png"
            alt="Fiel — cream fluffy puppy with a blaugrana collar and gold heart tag"
            width={176}
            height={176}
            priority
            className="h-40 w-40 rounded-full object-cover ring-4 ring-accent/50 sm:h-44 sm:w-44"
          />
          <span
            aria-hidden
            className="blaugrana-stripe absolute -bottom-2 left-1/2 h-3 w-28 -translate-x-1/2 rounded-full"
          />
        </div>

        <p className="mt-10 text-sm font-semibold tracking-widest text-accent uppercase">
          {site.meaning}
        </p>
        <h1 className="mt-3 text-5xl font-extrabold tracking-tight text-white sm:text-6xl">
          Hello, I’m {site.name}
        </h1>
        <p className="mt-4 text-xl text-accent-soft italic">
          “{site.tagline}”
        </p>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300">
          {site.intro}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href={site.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-navy-950 transition hover:bg-accent-soft"
          >
            Watch {site.youtubeHandle} on YouTube
          </a>
          <a
            href="#about"
            className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            About me
          </a>
        </div>
      </div>
    </section>
  );
}
