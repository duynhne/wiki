export type AwsHeroPill = { label: string; tone: "orange" | "blue" | "purple" | "green" | "cyan" | "red" };

/** Hero pills — gitops-eks-portfolio.html */
export const awsGitopsHeroPills: AwsHeroPill[] = [
  { label: "FluxCD Operator", tone: "orange" },
  { label: "Terraform", tone: "blue" },
  { label: "Calico CNI", tone: "cyan" },
  { label: "Karpenter", tone: "green" },
  { label: "KEDA", tone: "purple" },
  { label: "Go 1.23", tone: "cyan" },
  { label: "Grafana Operator", tone: "orange" },
  { label: "Kyverno", tone: "red" },
  { label: "GitHub Actions", tone: "blue" },
  { label: "Kustomize", tone: "cyan" },
  { label: "EFS RWX", tone: "green" },
];

export const awsGitopsHeroStats = [
  { value: "2", label: "EKS Clusters" },
  { value: "6", label: "Applications" },
  { value: "366+", label: "Passing Tests" },
  { value: "100%", label: "GitOps Automated" },
  { value: "RWX", label: "Shared Storage (EFS)" },
];

export type AwsTechCard = { icon: string; title: string; body: string };

export const awsGitopsTechCards: AwsTechCard[] = [
  {
    icon: "🌐",
    title: "Calico CNI",
    body: "Advanced networking with network policies and BGP routing for zero-trust pod-to-pod communication.",
  },
  {
    icon: "⚡",
    title: "Karpenter + KEDA",
    body: "Fast node provisioning in seconds. Event-driven pod autoscaling with custom metrics. HPA: 3–11 replicas.",
  },
  {
    icon: "📊",
    title: "Grafana Cloud",
    body: "Enterprise observability with Alloy agents, Prometheus metrics, Loki logs, and real-time dashboards.",
  },
  {
    icon: "🛡️",
    title: "Kyverno",
    body: "Policy-as-code for Kubernetes. Security baseline enforcement written in YAML, not Rego.",
  },
  {
    icon: "🔒",
    title: "External Secrets",
    body: "Zero secrets in Git. AWS Secrets Manager synced to Kubernetes via ESO with IRSA authentication.",
  },
  {
    icon: "💾",
    title: "EFS RWX Storage",
    body: "ReadWriteMany shared storage across multiple pods with init container pattern and HPA compatibility.",
  },
];

export const awsGitopsOverviewLead =
  "A complete, production-ready GitOps implementation demonstrating modern cloud-native practices on AWS. This project showcases enterprise-grade infrastructure automation, multi-cluster management, and comprehensive CI/CD pipelines.";

export const awsGitopsOverviewAlert =
  "This is not a toy project — it's a fully operational, production-grade infrastructure running on AWS with real applications, advanced auto-scaling (Karpenter + KEDA), Calico CNI for network policies, monitoring, and security controls.";

export const awsGitopsClusterProd = {
  title: "PROD Cluster — us-east-2",
  badge: "MANUAL SYNC ✓",
  lines: [
    "3 managed nodes + Karpenter SPOT (1 per AZ)",
    "3 NAT gateways (AZ-a, AZ-b, AZ-c — full HA)",
    "Manual sync — approval required",
    "HTTPS/TLS via ACM certificates",
    "DNS: *.gitops.duyne.me via Route 53",
  ],
};

export const awsGitopsArchitectureFeatures = [
  "Separate Clusters: Complete blast radius isolation between DEV and PROD",
  "PROD 3-AZ Deployment: Public + Private subnets in us-east-2a/b/c — survive full AZ outage",
  "3 NAT Gateways (PROD): 1 per AZ — private subnet traffic stays in same AZ for egress",
  "TopologySpreadConstraints: Pods distributed across 3 AZs — maxSkew:1 per zone",
  "Pod Disruption Budgets: minAvailable: 2 on all PROD apps — safe during rolling deploys",
  "GitOps-First: All changes flow through Git — no manual kubectl in PROD",
  "Infrastructure as Code: 100% Terraform-managed infrastructure",
  "9 VPC Endpoints: Private subnet connectivity — STS, EC2, EKS, EFS, SSM, ELB… ENI per AZ",
];
