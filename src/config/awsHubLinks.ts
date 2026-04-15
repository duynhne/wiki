import { AWS_EKS_NLB_HUB_LINKS, type AwsEksNlbHubLink } from "@/config/eksNlbReferenceDiagrams";

export type AwsHubLink = AwsEksNlbHubLink;

const AWS_GITHUB_OIDC_HUB: AwsHubLink = {
  href: "/aws/github-actions-oidc",
  title: "GitHub Actions → AWS (OIDC)",
  description:
    "Không lưu long-lived AWS key trên GitHub — STS cấp credential tạm qua OIDC/JWT; trust policy theo repo/branch.",
};

const AWS_GITOPS_EKS_HUB: AwsHubLink = {
  href: "/aws/gitops-eks",
  title: "GitOps trên EKS (portfolio)",
  description: "Kiến trúc platform GitOps trên AWS EKS — diagram và luồng (port từ wiki).",
};

/** Hub `/aws` — guide EKS, OIDC, GitOps EKS, rồi các diagram EKS (thứ tự cố định) */
export const AWS_HUB_LINKS: AwsHubLink[] = [
  AWS_EKS_NLB_HUB_LINKS[0],
  AWS_GITHUB_OIDC_HUB,
  AWS_GITOPS_EKS_HUB,
  ...AWS_EKS_NLB_HUB_LINKS.slice(1),
];
