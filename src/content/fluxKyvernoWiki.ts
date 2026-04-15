export type FluxTocItem = { id: string; label: string };

export const fluxTocItems: FluxTocItem[] = [
  { id: "overview", label: "Overview" },
  { id: "helm-chart", label: "D2 Repos" },
  { id: "d2-infra", label: "d2-infra" },
  { id: "generic-helm-chart", label: "Generic Chart" },
  { id: "kind-bootstrap", label: "Kind Bootstrap" },
  { id: "fluxinstance", label: "FluxInstance + OCI" },
  { id: "gitless", label: "Gitless GitOps" },
  { id: "resourceset", label: "ResourceSet Tenants" },
  { id: "ephemeral", label: "Ephemeral Envs" },
  { id: "kyverno", label: "Kyverno Layers" },
  { id: "fluxreport", label: "FluxReport" },
  { id: "cicd", label: "CI/CD" },
  { id: "time-delivery", label: "Time-Based Delivery" },
];

export type FluxArchNode = {
  title: string;
  description: string;
  highlight: "highlight" | "highlight2" | "highlight3" | "highlight4";
};

export const fluxOverviewArchNodes: FluxArchNode[] = [
  {
    title: "🏗️ FluxInstance",
    description:
      "Lifecycle management cho tất cả Flux controllers. Auto-upgrade, multi-tenancy lockdown, OCI sync config.",
    highlight: "highlight",
  },
  {
    title: "📦 ResourceSet",
    description:
      "Template engine cho tenant/app provisioning. Thay thế hoàn toàn Kustomize overlays và Kyverno generate.",
    highlight: "highlight2",
  },
  {
    title: "🔌 ResourceSetInputProvider",
    description: "Dynamic inputs từ GitHub PR, GitLab MR, ConfigMap, Secret. Tạo ephemeral envs tự động.",
    highlight: "highlight3",
  },
  {
    title: "📊 FluxReport",
    description: "Built-in observability. Status của tất cả components, sync health, drift detection — không cần tool ngoài.",
    highlight: "highlight4",
  },
];

export type FluxCompareRow = { concern: string; before: string; after: string };

export const fluxCompareRows: FluxCompareRow[] = [
  { concern: "Install Flux", before: "flux bootstrap CLI, commit vào Git", after: "FluxInstance CR — declarative, self-managing" },
  { concern: "Multi-env config", before: "Kustomize base/overlays per cluster", after: "FluxInstance per cluster, sync từ OCI tag" },
  { concern: "Onboard tenant", before: "Copy overlay folder, Kyverno generate SA/RB/NP", after: "ResourceSet: thêm 5 dòng input" },
  { concern: "Secret sync", before: "Kyverno clone policy", after: "copyFrom annotation native" },
  { concern: "Label injection", before: "Kyverno mutate policy", after: "spec.commonMetadata.labels trong FluxInstance" },
  { concern: "Multi-tenancy lockdown", before: "Kyverno validate policy", after: "multitenant: true — built-in" },
  { concern: "Delivery source", before: "GitRepository — Flux cần network tới Git", after: "OCIRepository — pull từ registry, Gitless" },
  { concern: "Ephemeral envs", before: "Manual script hoặc không có", after: "ResourceSetInputProvider + GitHub PR label" },
  { concern: "Flux upgrade", before: "flux bootstrap lại, commit lên Git", after: "Sửa version trong FluxInstance, Flux tự upgrade" },
  { concern: "Observability", before: "kubectl get kustomization -A", after: "FluxReport CR — aggregated cluster health" },
];

export const fluxD2ReposIntro = {
  sectionNum: "01 — D2 REPOSITORIES",
  title: "D2 Reference Architecture — 3 Repos, 3 Roles",
  body:
    "Đây là điều quan trọng nhất cần hiểu đúng: D2 không phải một Helm chart cho tất cả. D2 tách ra 3 Git repositories độc lập, mỗi repo có ownership, permission, và delivery pipeline riêng.",
};
