import type { BreadcrumbSegment } from "@/components/layout/DocsBreadcrumb";

/** Trang index `/gcp` — Hub / GCP (current) */
export const breadcrumbHubGcp: BreadcrumbSegment[] = [
  { href: "/", label: "Hub" },
  { label: "GCP" },
];

/** `/gcp/gitops-networking` — Hub / GCP / GitOps networking (current) */
export function breadcrumbGcpGitopsNetworking(): BreadcrumbSegment[] {
  return [
    { href: "/", label: "Hub" },
    { href: "/gcp", label: "GCP" },
    { label: "GitOps networking" },
  ];
}

/** Trang index `/gitops` — Hub / GitOps (current) */
export const breadcrumbHubGitops: BreadcrumbSegment[] = [
  { href: "/", label: "Hub" },
  { label: "GitOps" },
];

/** `/gitops/flux-kyverno` — Hub / GitOps / Flux + Kyverno (current) */
export function breadcrumbGitopsFluxKyverno(): BreadcrumbSegment[] {
  return [
    { href: "/", label: "Hub" },
    { href: "/gitops", label: "GitOps" },
    { label: "Flux Operator + Kyverno" },
  ];
}

/** `/aws/gitops-eks` — Hub / AWS / GitOps EKS (current) */
export function breadcrumbAwsGitopsEks(): BreadcrumbSegment[] {
  return [
    { href: "/", label: "Hub" },
    { href: "/aws", label: "AWS" },
    { label: "GitOps EKS" },
  ];
}
