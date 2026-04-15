import Link from "next/link";

export type BreadcrumbSegment = {
  href?: string;
  label: string;
};

export function DocsBreadcrumb({ segments }: { segments: BreadcrumbSegment[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
      {segments.map((seg, i) => {
        const isLast = i === segments.length - 1;
        return (
          <span key={`${seg.label}-${i}`}>
            {i > 0 ? <span className="mx-2">/</span> : null}
            {isLast || !seg.href ? (
              <span className={isLast ? "text-slate-400" : undefined}>{seg.label}</span>
            ) : (
              <Link
                href={seg.href}
                className="rounded-sm hover:text-slate-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500/80"
              >
                {seg.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
