import Link from "next/link";
import { LearnPageHeader } from "@/components/layout/LearnPageHeader";
import { breadcrumbHubGitops } from "@/config/wikiBreadcrumbs";

export default function GitopsIndexPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <LearnPageHeader
        breadcrumb={breadcrumbHubGitops}
        title="GitOps"
        description="Flux, Kyverno, policy-as-code — tài liệu port từ wiki."
      />
      <ul className="mt-8 space-y-3">
        <li>
          <Link
            href="/gitops/flux-kyverno"
            className="block rounded-xl border border-slate-800 bg-slate-900/40 px-4 py-4 text-slate-200 transition hover:border-slate-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500/80"
          >
            <span className="font-medium">Flux Operator + Kyverno</span>
            <span className="mt-1 block text-sm text-slate-500">Production platform guide — port từ flux-operator-kyverno.html.</span>
          </Link>
        </li>
      </ul>
    </div>
  );
}
