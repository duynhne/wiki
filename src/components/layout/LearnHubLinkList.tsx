import Link from "next/link";

export type LearnHubLinkItem = {
  href: string;
  title: string;
  description: string;
};

const linkClassName =
  "block rounded-lg border border-slate-800 bg-slate-900/40 px-4 py-3 text-slate-200 transition hover:border-slate-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500/80";

export function LearnHubLinkList({ items }: { items: LearnHubLinkItem[] }) {
  return (
    <ul className="mt-8 space-y-3">
      {items.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className={linkClassName}>
            <span className="font-medium">{item.title}</span>
            <span className="mt-1 block text-sm text-slate-500">{item.description}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
