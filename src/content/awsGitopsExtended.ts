/** Extended prose + tables — gitops-eks-portfolio.html (networking, interview, LZ, stack, IaC) */

export type AwsGitopsNavItem = { href: string; label: string };

export const awsGitopsNavItems: AwsGitopsNavItem[] = [
  { href: "#overview", label: "Overview" },
  { href: "#architecture", label: "Architecture" },
  { href: "#networking", label: "Networking" },
  { href: "#interview", label: "Interview" },
  { href: "#landingzone", label: "Landing Zone" },
  { href: "#gitops", label: "GitOps" },
  { href: "#oidc", label: "OIDC" },
  { href: "#scaling", label: "Scaling" },
  { href: "#security", label: "Security" },
  { href: "#stack", label: "Tech Stack" },
  { href: "#iac", label: "IaC" },
  { href: "#podidentity", label: "Pod Identity" },
  { href: "#grafana", label: "Grafana" },
  { href: "#vector", label: "Vector" },
  { href: "#victoria", label: "VictoriaMetrics" },
  { href: "#kyverno", label: "Kyverno" },
  { href: "#repos", label: "Repos" },
];

/** GitOps workflow — horizontal flow (wiki #gitops) */
export const awsGitopsFlowSteps: { icon: string; label: string }[] = [
  { icon: "👨‍💻", label: "Engineer pushes to main" },
  { icon: "🔧", label: "GitHub Actions — CI" },
  { icon: "📦", label: "Push Docker Hub" },
  { icon: "📄", label: "Update Kustomize overlay" },
  { icon: "🔄", label: "Flux source-controller polls Git (30s)" },
  { icon: "✅", label: "kustomize-controller reconciles PROD" },
  { icon: "🔒", label: "Manual gate → PROD Kustomization" },
];

export const awsGitopsProdGateNote =
  "PROD Kustomization thường để spec.suspend: true mặc định; workflow promote-prod chỉ chạy sau Environment approval — Flux reconcile tự động sau đó.";

export const awsGitopsFluxBootstrapOldBullets: string[] = [
  "flux bootstrap CLI tạo manifest → push Git; khó IaC hóa hết.",
  "Khó tune requests/limits cho từng controller.",
];

export const awsGitopsFluxOperatorBullets: string[] = [
  "Flux Operator + FluxInstance CRD — declarative, Terraform/kubectl friendly.",
  "Upgrade bằng cách đổi spec.distribution.version; operator reconcile controllers.",
  "Kustomize patches cho concurrency, NetworkPolicy nội bộ flux-system.",
];

export const awsOidcLegacyBullets: string[] = [
  "IAM user long-lived keys trong GitHub Secrets — lộ là mất quyền vĩnh viễn.",
  "Rotate thủ công, khó least-privilege theo từng workflow.",
];

export const awsOidcFedBullets: string[] = [
  "GitHub mint JWT (TTL ngắn), STS AssumeRoleWithWebIdentity → temp creds.",
  "Trust policy giới hạn repo/branch/environment; CloudTrail audit đầy đủ.",
];

/** Trang chi tiết OIDC + YAML mẫu */
export const awsOidcDeepDivePath = "/aws/github-actions-oidc";

export const awsScalingLead =
  "Chiến lược multi-layer: Karpenter (node, 30–60s), KEDA (event-driven pod), HPA (CPU/mem 3–11 replicas). Cluster Autoscaler classic thường 3–5 phút cho node mới.";

export type AwsScalingLayer = { emoji: string; name: string; desc: string; badge: string };

export const awsScalingLayers: AwsScalingLayer[] = [
  {
    emoji: "🚀",
    name: "Karpenter v1.4.2",
    desc: "Node provisioning nhanh, SPOT, bin-packing, AL2023 AMI family.",
    badge: "30–60 sec / node",
  },
  {
    emoji: "📊",
    name: "KEDA 2.18.x",
    desc: "Scale theo CloudWatch, Prometheus, Kafka; scale-to-zero khi cần.",
    badge: "Custom metrics",
  },
  {
    emoji: "📈",
    name: "HPA",
    desc: "CPU > 70% / Memory > 80% — song song với KEDA trên metrics API.",
    badge: "3 → 11 replicas",
  },
];

export type AwsScalingVersionRow = { component: string; oldV: string; newV: string; reason: string };

export const awsScalingVersionRows: AwsScalingVersionRow[] = [
  {
    component: "AWS EKS",
    oldV: "1.31",
    newV: "1.34",
    reason: "Standard support, containerd 2.x, DRA / storage improvements",
  },
  {
    component: "Karpenter",
    oldV: "v1.0.5",
    newV: "v1.4.2",
    reason: "Stable v1 API; AL2023 AMI",
  },
  {
    component: "KEDA",
    oldV: "2.16.1",
    newV: "2.18.x",
    reason: "Supported release line",
  },
];

export type AwsScalingHpaRow = { app: string; replicas: string; minMax: string; cpu: string; mem: string };

export const awsScalingHpaSampleRows: AwsScalingHpaRow[] = [
  { app: "go-app-prod", replicas: "3", minMax: "3 / 10", cpu: "0%", mem: "34%" },
  { app: "demo-app-prod", replicas: "3", minMax: "3 / 9", cpu: "1%", mem: "62%" },
  { app: "api-app-prod", replicas: "3", minMax: "3 / 11", cpu: "1%", mem: "34%" },
];

export const awsSecurityComplianceIntro =
  "Tầng account (SCP, CloudTrail) → VPC (SG, NACL, flow logs) → cluster (Kyverno, NetworkPolicy, IRSA) → workload (non-root, read-only rootfs). Wiki HTML có thêm sơ đồ defense grid; semantics được giữ ở checklist và stack cards.";

export const awsInterviewQ2OneLiner =
  "PrivateLink = expose đúng một dịch vụ, một chiều, CIDR consumer không cần khớp. Transit Gateway = full routing hub-and-spoke giữa nhiều VPC/on-prem — cần thiết kế route table và CIDR không overlap.";

export type AwsInterviewQuickRefRow = { scenario: string; use: string; avoid: string };

export const awsInterviewQuickRefRows: AwsInterviewQuickRefRow[] = [
  {
    scenario: "Private subnet cần pull image từ ECR",
    use: "VPC Endpoint (ecr.dkr) + NAT fallback",
    avoid: "Kéo image public qua NAT không cần thiết",
  },
  {
    scenario: "3+ VPC cần connectivity",
    use: "Transit Gateway hub-and-spoke",
    avoid: "Mesh VPC peering N²",
  },
  {
    scenario: "Expose internal API cho account khác, CIDR overlap",
    use: "PrivateLink (NLB + Endpoint Service)",
    avoid: "Peering (cần CIDR disjoint)",
  },
  {
    scenario: "EKS pod → S3 không qua internet",
    use: "S3 Gateway Endpoint (free) + route",
    avoid: "NAT egress cho S3",
  },
  {
    scenario: "Multi-account + on-prem share Direct Connect",
    use: "TGW + Direct Connect Gateway",
    avoid: "DX riêng từng account",
  },
];

export const awsVpcEndpointsIntro =
  "Private cluster = không có route internet từ worker node. Mỗi AWS API call phải qua VPC Endpoint. Thiếu một endpoint → service crash theo cách khó debug.";

export const awsVpcEndpointsKarpenterAlert =
  "Phải set AWS_ISOLATED_VPC=true và clusterCIDR manually. Thiếu ec2 + sts endpoint → Karpenter khởi động nhưng không provision được node.";

export type AwsSecurityGroupRow = {
  name: string;
  nameColor: string;
  inbound: string;
  outbound: string;
  attached: string;
};

export const awsSecurityGroupRows: AwsSecurityGroupRow[] = [
  {
    name: "alb-sg",
    nameColor: "#60a5fa",
    inbound: "443 from 0.0.0.0/0 (internet)\n80 redirect → 443",
    outbound: "8080 → node-sg only",
    attached: "ALB (managed by LBC)",
  },
  {
    name: "node-sg",
    nameColor: "#a78bfa",
    inbound: "8080 from alb-sg\nAll from node-sg (pod-to-pod)\n443 from control-plane-sg",
    outbound: "All (NAT GW / VPC EP)",
    attached: "EC2 worker nodes",
  },
  {
    name: "efs-sg",
    nameColor: "#22d3ee",
    inbound: "2049 (NFS) from node-sg CIDR only",
    outbound: "Deny all",
    attached: "EFS Mount Targets",
  },
  {
    name: "vpce-sg",
    nameColor: "#818cf8",
    inbound: "443 from node-sg CIDR (10.0.11.0/24, 10.0.12.0/24, 10.0.13.0/24)",
    outbound: "Deny all",
    attached: "Interface VPC Endpoints",
  },
  {
    name: "eks-control-plane-sg",
    nameColor: "#34d399",
    inbound: "443 from node-sg (kubelet → API server)",
    outbound: "All to node-sg",
    attached: "EKS managed (auto-created)",
  },
];

export const awsInterviewQ1IgwBullets = [
  "Attach vào VPC — cho phép traffic hai chiều giữa internet và resource có public IP.",
  "EC2 trong public subnet + Elastic IP + route 0.0.0.0/0 → IGW = reachable từ internet.",
  "Bản thân IGW không làm NAT — nó chỉ là gateway; OS của EC2 giữ private IP.",
  "Dùng cho: ALB/NLB public, bastion host, public-facing EC2.",
];

export const awsInterviewQ1NatBullets = [
  "Đặt trong public subnet — cho phép private subnet đi ra internet một chiều (outbound only).",
  "Private EC2/pod không có public IP → route 0.0.0.0/0 → NAT GW → IGW → internet.",
  "NAT GW làm SNAT: thay source IP private → Elastic IP của NAT GW.",
  "Internet không thể initiate connection vào private resource qua NAT GW.",
  "Dùng cho: EKS pods pull image, Lambda update, RDS patch — không expose ra ngoài.",
];

export const awsInterviewQ1Tip =
  "Tại sao PROD cần 3 NAT GW? Mỗi AZ một cái để tránh cross-AZ data transfer fee (~$0.01/GB) và HA. DEV dùng 1 NAT GW để tiết kiệm ~$32/tháng.";

export const awsLandingZoneSingleBad = [
  "DEV + PROD cùng account → IAM policy lỗi → prod data bị xóa.",
  "Service quota shared: một team dùng hết EC2 limit, team khác không deploy được.",
  "Blast radius: một IAM role compromise → toàn bộ infra bị ảnh hưởng.",
  "Cost allocation mơ hồ: không biết team nào tốn bao nhiêu.",
  "Compliance: PCI/HIPAA workload cùng account với dev sandbox.",
];

export const awsLandingZoneMultiGood = [
  "Blast radius isolation: account boundary là security boundary mạnh nhất AWS.",
  "Service quota per-account: Prod không bị ảnh hưởng bởi dev experiments.",
  "Cost clarity: cost per account → tag theo team/product.",
  "Least privilege: Developer không có access vào prod account.",
  "SCP: Prod account bị deny mọi thứ ngoài whitelist, kể cả root user.",
];

export type AwsTechStackCard = { title: string; items: string[] };

export const awsTechStackCards: AwsTechStackCard[] = [
  {
    title: "☁️ Cloud Platform",
    items: [
      "AWS EKS (Kubernetes 1.34)",
      "VPC with public/private subnets",
      "Application Load Balancers",
      "AWS Secrets Manager",
      "KMS for encryption",
      "EFS for shared storage (RWX)",
      "9 VPC Endpoints",
    ],
  },
  {
    title: "🔄 GitOps & CI/CD",
    items: [
      "FluxCD Operator (auto-reconcile, health checks)",
      "GitHub Actions Reusable Workflows",
      "Kustomize for config mgmt",
      "Multi-platform Docker builds",
      "Automated testing pipeline",
      "FluxInstance + ResourceSet pattern",
    ],
  },
  {
    title: "⚡ Auto-Scaling",
    items: [
      "Karpenter v1.4.2 — node scaling",
      "KEDA 2.18.x — event-driven",
      "HPA — 3–11 replicas",
      "Fast provisioning (seconds)",
      "Cost-optimized SPOT nodes",
      "Multi-AZ distribution",
    ],
  },
  {
    title: "📊 Observability",
    items: [
      "Grafana Cloud (SaaS)",
      "Grafana Alloy agents",
      "Prometheus metrics",
      "Loki log aggregation",
      "Kube State Metrics",
      "Node Exporter",
    ],
  },
  {
    title: "🔒 Security & Policy",
    items: [
      "Kyverno — policy engine",
      "External Secrets Operator",
      "AWS Secrets Manager",
      "Calico network policies",
      "IRSA for AWS access",
      "Non-root containers",
    ],
  },
  {
    title: "💻 Applications",
    items: [
      "Go REST API",
      "Node.js Express apps",
      "React frontends",
      "REST APIs",
      "Health check endpoints",
      "Spring Security (Basic Auth)",
    ],
  },
];

export type AwsIacModuleRow = { module: string; creates: string };

export const awsIacTerraformModules: AwsIacModuleRow[] = [
  { module: "VPC Module", creates: "Public/private subnets, NAT gateways (3, 1 per AZ), 9 VPC endpoints, route tables, IGW" },
  { module: "EKS Module", creates: "Managed Kubernetes cluster, managed node groups (2× t3.medium), OIDC provider for IRSA" },
  { module: "Karpenter Module", creates: "IAM roles, EC2NodeClass, NodePool, aws-auth ConfigMap entry" },
  { module: "ALB Controller Module", creates: "IAM role with IRSA, Helm release, IngressClass" },
  { module: "External Secrets Module", creates: "IAM role with IRSA, Helm release, ClusterSecretStore" },
];

export const awsIacLabelsTfSnippet = `# modules/_common/labels.tf — dùng chung mọi module
locals {
  default_tags = {
    (basename(abspath(path.module))) = var.name
    "terraform-module"              = basename(abspath(path.module))
    "product"                       = var.product
    "team"                          = var.team
    "environment"                   = var.environment
    "managed-by"                    = "terraform"
  }
  merged_tags = merge(local.default_tags, var.tags)
}

variable "name"        { type = string }
variable "product"     { type = string }
variable "environment" { type = string }
variable "tags"        { type = map(string); default = {} }
variable "team"        { type = string; default = "" }
variable "squad" {
  type        = string
  default     = ""
  description = "Deprecated: use team instead"
}
locals {
  resolved_team = coalesce(var.team, var.squad, "unknown")
}`;

export const awsIacEksConsumeSnippet = `# modules/eks/main.tf — consuming the pattern
module "eks" {
  source      = "../modules/eks"
  name        = "prod-cluster"
  product     = "platform"
  team        = "infra"
  environment = "prod"
  tags = {
    "cost-center" = "engineering"
    "criticality" = "high"
  }
}

resource "aws_eks_cluster" "this" {
  name = var.name
  tags = local.merged_tags
}`;
