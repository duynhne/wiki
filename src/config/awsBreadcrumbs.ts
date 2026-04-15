import type { BreadcrumbSegment } from "@/components/layout/DocsBreadcrumb";

/** Trang `/aws` — Hub / AWS (current) */
export const breadcrumbHubAws: BreadcrumbSegment[] = [
  { href: "/", label: "Hub" },
  { label: "AWS" },
];

/** Trang guide `/aws/eks-nlb` — Hub / AWS / EKS + NLB (current) */
export const breadcrumbHubAwsEksNlb: BreadcrumbSegment[] = [
  { href: "/", label: "Hub" },
  { href: "/aws", label: "AWS" },
  { label: "EKS + NLB" },
];

/** Trang `/aws/github-actions-oidc` — Hub / AWS / GitHub Actions OIDC (current) */
export const breadcrumbHubAwsGithubOidc: BreadcrumbSegment[] = [
  { href: "/", label: "Hub" },
  { href: "/aws", label: "AWS" },
  { label: "GitHub Actions OIDC" },
];

/** Trang diagram độc lập `/aws/<slug>` — Hub / AWS / nhãn trang (current) */
export function breadcrumbAwsStandaloneDiagram(diagramPageLabel: string): BreadcrumbSegment[] {
  return [
    { href: "/", label: "Hub" },
    { href: "/aws", label: "AWS" },
    { label: diagramPageLabel },
  ];
}
