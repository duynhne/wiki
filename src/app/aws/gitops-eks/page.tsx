import type { Metadata } from "next";
import { AwsGitopsWikiPage } from "@/components/wiki/aws-gitops/AwsGitopsWikiPage";
import { breadcrumbAwsGitopsEks } from "@/config/wikiBreadcrumbs";

export const metadata: Metadata = {
  title: "GitOps trên EKS",
  description: "Enterprise GitOps on AWS EKS — React port từ wiki (gitops-eks-portfolio.html).",
};

export default function AwsGitopsEksPage() {
  return (
    <AwsGitopsWikiPage
      title="GitOps trên AWS EKS"
      description="Portfolio kiến trúc GitOps / platform — hero, overview, architecture, VPC ingress diagram."
      breadcrumb={breadcrumbAwsGitopsEks()}
    />
  );
}
