import type { Metadata } from "next";
import { GcpWikiPage } from "@/components/wiki/gcp/GcpWikiPage";
import { breadcrumbGcpGitopsNetworking } from "@/config/wikiBreadcrumbs";

export const metadata: Metadata = {
  title: "GCP — GitOps networking",
  description: "GCP Cloud Engineer portfolio — React port từ wiki (gcp-portfolio.html).",
};

export default function GcpGitopsNetworkingPage() {
  return (
    <GcpWikiPage
      title="GCP — GitOps networking"
      description="Portfolio đầy đủ (hero, sections, diagram) — port first-class trong app, không iframe."
      breadcrumb={breadcrumbGcpGitopsNetworking()}
    />
  );
}
