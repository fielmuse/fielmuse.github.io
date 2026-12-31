import { videos, type Video } from "@/lib/data";
import SectionHeading from "./SectionHeading";

function VideoCard({ video }: { video: Video }) {
  const isLive = video.status === "live";
  const content = (
    <>
      <span
        className={`inline-block rounded-full px-3 py-1 text-xs font-bold tracking-wide uppercase ${
          isLive
            ? "bg-accent text-navy-950"
            : "border border-white/15 bg-white/5 text-slate-300"
        }`}
      >
        {video.badge}
      </span>
      <h3 className="mt-4 text-lg leading-snug font-bold text-white">
        {video.title}
      </h3>
      <p className="mt-2 leading-relaxed text-slate-300">
        {video.description}
      </p>
      {isLive && (
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
          Watch on YouTube
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
            aria-hidden
          >
            <path d="M7 17L17 7M8 7h9v9" />
          </svg>
        </span>
      )}
    </>
  );

  const className =
    "block h-full rounded-3xl border border-white/10 bg-navy-800/60 p-7 shadow-lg shadow-black/20 transition hover:border-accent/40";

  return isLive && video.url ? (
    <a
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {content}
    </a>
  ) : (
    <article className={className}>{content}</article>
  );
}

export default function Videos() {
  return (
    <section id="videos" className="scroll-mt-28 py-16 pb-24">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading eyebrow="Videos" title="Latest & Coming Soon" />
        <div className="grid gap-5 sm:grid-cols-2">
          {videos.map((video) => (
            <VideoCard key={video.title} video={video} />
          ))}
        </div>
      </div>
    </section>
  );
}
