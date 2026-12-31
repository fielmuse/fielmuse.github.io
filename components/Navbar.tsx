import Image from "next/image";
import { navLinks, site } from "@/lib/data";

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav className="flex items-center gap-1 rounded-full border border-white/10 bg-navy-800/80 py-2 pr-2 pl-3 shadow-lg shadow-black/30 backdrop-blur-md sm:gap-2">
        <a href="#top" className="flex items-center gap-2 pr-1">
          <Image
            src="/fiel.png"
            alt="Fiel, the cream puppy mascot"
            width={32}
            height={32}
            className="h-8 w-8 rounded-full object-cover ring-2 ring-accent/60"
          />
          <span className="text-base font-bold tracking-tight text-white">
            {site.name}
          </span>
        </a>
        <ul className="hidden items-center gap-1 sm:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3 py-1.5 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={site.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-navy-950 transition hover:bg-accent-soft"
        >
          YouTube
        </a>
      </nav>
    </header>
  );
}
