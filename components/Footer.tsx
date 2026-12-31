import { site } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950/60">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-6 py-10 text-center">
        <p className="font-semibold text-white">
          {site.name} — <span className="text-accent-soft italic">{site.tagline}</span>
        </p>
        <p className="text-sm text-slate-400">
          Made with <span className="text-gold">♥</span> for Rafid
        </p>
        <div className="mt-1 flex items-center gap-5 text-sm">
          <a
            href={site.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-300 transition hover:text-accent"
          >
            {site.youtubeHandle}
          </a>
          <a
            href={site.rafidsSite}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-300 transition hover:text-accent"
          >
            jawadurrafid.com
          </a>
        </div>
      </div>
    </footer>
  );
}
