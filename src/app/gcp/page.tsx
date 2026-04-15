import Link from "next/link";
import { LearnPageHeader } from "@/components/layout/LearnPageHeader";
import { breadcrumbHubGcp } from "@/config/wikiBreadcrumbs";

export default function GcpIndexPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <LearnPageHeader
        breadcrumb={breadcrumbHubGcp}
        title="GCP"
        description="Tài liệu port từ wiki — Cloud Engineer, networking và GitOps trên GCP."
      />
      <ul className="mt-8 space-y-3">
        <li>
          <Link
            href="/gcp/gitops-networking"
            className="block rounded-xl border border-slate-800 bg-slate-900/40 px-4 py-4 text-slate-200 transition hover:border-slate-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500/80"
          >
            <span className="font-medium">GitOps networking (portfolio)</span>
            <span className="mt-1 block text-sm text-slate-500">Nội dung từ gcp-portfolio.html — diagram và sections đầy đủ.</span>
          </Link>
        </li>
      </ul>
    </div>
  );
}
