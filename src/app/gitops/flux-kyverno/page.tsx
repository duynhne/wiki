import type { Metadata } from "next";
import { FluxWikiPage } from "@/components/wiki/flux/FluxWikiPage";
import { breadcrumbGitopsFluxKyverno } from "@/config/wikiBreadcrumbs";

export const metadata: Metadata = {
  title: "Flux Operator + Kyverno",
  description: "Production platform guide — React port từ wiki (flux-operator-kyverno.html).",
};

export default function GitopsFluxKyvernoPage() {
  return (
    <FluxWikiPage
      title="Flux Operator + Kyverno"
      description="Hướng dẫn platform — overview, bảng so sánh, Gitless pipeline diagram."
      breadcrumb={breadcrumbGitopsFluxKyverno()}
    />
  );
}
