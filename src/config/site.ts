/**
 * Hub / nav content — single source for track titles and deep links.
 */

/** Top bar navigation (must stay in sync with routes only here). */
export type SiteHeaderNavItem = {
  href: string;
  label: string;
};

export const siteHeaderNav: SiteHeaderNavItem[] = [
  { href: "/", label: "Hub" },
  { href: "/aws", label: "AWS" },
  { href: "/gcp", label: "GCP" },
  { href: "/gitops", label: "GitOps" },
  { href: "/postgresql", label: "PostgreSQL" },
];

/** Main EKS + NLB guide (diagram links live under this section). */
export const awsEksNlbGuideHref = "/aws/eks-nlb";

export type SiteTrackId = "aws" | "gcp" | "gitops" | "postgresql";

export type HubDeepLink = {
  href: string;
  label: string;
};

export type HubTrack = {
  id: SiteTrackId;
  title: string;
  description: string;
  indexHref: string;
  accent: "aws" | "gcp" | "gitops" | "pg";
  deepLinks: HubDeepLink[];
};

export const hubTracks: HubTrack[] = [
  {
    id: "aws",
    title: "AWS",
    description:
      "EKS + NLB, GitHub Actions OIDC, GitOps trên EKS — guide và diagram.",
    indexHref: "/aws",
    accent: "aws",
    deepLinks: [
      { href: awsEksNlbGuideHref, label: "EKS + NLB — guide chính" },
      { href: "/aws/github-actions-oidc", label: "GitHub Actions → AWS (OIDC)" },
      { href: "/aws/gitops-eks", label: "GitOps trên EKS (portfolio)" },
      { href: "/aws/traffic-flow", label: "Diagram: NLB traffic flow" },
    ],
  },
  {
    id: "gcp",
    title: "GCP",
    description: "Cloud Engineer — portfolio và networking/GitOps trên GCP (port từ wiki).",
    indexHref: "/gcp",
    accent: "gcp",
    deepLinks: [{ href: "/gcp/gitops-networking", label: "GitOps networking (portfolio)" }],
  },
  {
    id: "gitops",
    title: "GitOps",
    description: "Flux Operator, Kyverno, policy — platform guide (port từ wiki).",
    indexHref: "/gitops",
    accent: "gitops",
    deepLinks: [{ href: "/gitops/flux-kyverno", label: "Flux Operator + Kyverno" }],
  },
  {
    id: "postgresql",
    title: "PostgreSQL",
    description:
      "Diagram luồng SQL (INSERT/UPDATE/DELETE/MVCC) và trang kiến trúc nội bộ (memory, WAL, layers…).",
    indexHref: "/postgresql",
    accent: "pg",
    deepLinks: [
      { href: "/postgresql/flows", label: "Diagram luồng xử lý" },
      { href: "/postgresql/architecture", label: "Kiến trúc nội bộ" },
    ],
  },
];
