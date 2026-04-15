import Link from "next/link";
import type { HubTrack } from "@/config/site";

/** Accent classes driven by tokens in src/styles/theme.css (--track-aws, --track-gcp, --track-gitops, --track-pg). */
const accentStyles = {
  aws: {
    article:
      "border-slate-800/90 bg-[rgb(var(--surface-elevated)/0.55)] hover:border-[rgb(var(--track-aws)/0.4)] hover:shadow-[0_0_0_1px_rgb(var(--track-aws)/0.15)]",
    title: "group-hover:text-[rgb(var(--track-aws)/0.92)]",
    button:
      "bg-[rgb(var(--track-aws)/0.15)] text-[rgb(var(--track-aws)/0.95)] ring-1 ring-[rgb(var(--track-aws)/0.3)] hover:bg-[rgb(var(--track-aws)/0.25)]",
  },
  gcp: {
    article:
      "border-slate-800/90 bg-[rgb(var(--surface-elevated)/0.55)] hover:border-[rgb(var(--track-gcp)/0.45)] hover:shadow-[0_0_0_1px_rgb(var(--track-gcp)/0.18)]",
    title: "group-hover:text-[rgb(var(--track-gcp)/0.95)]",
    button:
      "bg-[rgb(var(--track-gcp)/0.14)] text-[rgb(var(--track-gcp)/0.98)] ring-1 ring-[rgb(var(--track-gcp)/0.35)] hover:bg-[rgb(var(--track-gcp)/0.22)]",
  },
  gitops: {
    article:
      "border-slate-800/90 bg-[rgb(var(--surface-elevated)/0.55)] hover:border-[rgb(var(--track-gitops)/0.4)] hover:shadow-[0_0_0_1px_rgb(var(--track-gitops)/0.14)]",
    title: "group-hover:text-[rgb(var(--track-gitops)/0.95)]",
    button:
      "bg-[rgb(var(--track-gitops)/0.12)] text-[rgb(var(--track-gitops)/0.98)] ring-1 ring-[rgb(var(--track-gitops)/0.28)] hover:bg-[rgb(var(--track-gitops)/0.2)]",
  },
  pg: {
    article:
      "border-slate-800/90 bg-[rgb(var(--surface-elevated)/0.55)] hover:border-[rgb(var(--track-pg)/0.4)] hover:shadow-[0_0_0_1px_rgb(var(--track-pg)/0.12)]",
    title: "group-hover:text-[rgb(var(--track-pg)/0.92)]",
    button:
      "bg-[rgb(var(--track-pg)/0.15)] text-[rgb(var(--track-pg)/0.95)] ring-1 ring-[rgb(var(--track-pg)/0.3)] hover:bg-[rgb(var(--track-pg)/0.25)]",
  },
} as const;

export function TrackCard({ track }: { track: HubTrack }) {
  const a = accentStyles[track.accent];

  return (
    <article
      className={`group flex h-full flex-col rounded-2xl border p-6 shadow-sm transition ${a.article}`}
    >
      <h2 className={`text-xl font-semibold text-white ${a.title}`}>{track.title}</h2>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
        {track.description}
      </p>

      <div className="mt-6 flex flex-col gap-3">
        <Link
          href={track.indexHref}
          className={`inline-flex w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium transition ${a.button}`}
        >
          Vào mục {track.title}
        </Link>
        <ul className="space-y-2 border-t border-slate-800/80 pt-4">
          {track.deepLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm text-slate-500 underline-offset-2 transition hover:text-slate-200 hover:underline"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
