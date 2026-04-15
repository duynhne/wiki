/** Deep sections + interview Q3/Q4 ported from gitops-eks-portfolio.html (semantic parity). */

export const awsInterviewQ3RdsSteps: string[] = [
  "Enable RDS logs: log_destination=csvlog, log_statement=all, log_min_duration_statement=1000 (slow query).",
  "RDS export sang CloudWatch Logs (parameter group: shared_preload_libraries=pgaudit nếu cần audit).",
  "Option A (managed): CloudWatch Logs → Kinesis Firehose → Elasticsearch Service (có thể thêm Lambda transform).",
  "Option B (self-hosted): Logstash/Filebeat trong VPC → subscribe CloudWatch Logs stream → push ES.",
];

export const awsInterviewQ3RmqSteps: string[] = [
  "RabbitMQ expose metrics qua Management Plugin HTTP API (:15672) và Prometheus endpoint (:15692).",
  "Logs: /var/log/rabbitmq/*.log — Filebeat sidecar (K8s) hoặc agent trên EC2.",
  "Filebeat: input.type: log → output.elasticsearch.hosts hoặc qua Logstash pipeline.",
  "Amazon MQ (managed RabbitMQ): logs auto → CloudWatch Logs → cùng pipeline như RDS.",
];

export const awsInterviewQ3TerraformSnippet = `# RDS: slow query + audit logs
resource "aws_db_parameter_group" "pg" {
  parameter {
    name  = "log_min_duration_statement"
    value = "1000" # ms
  }
  parameter {
    name  = "shared_preload_libraries"
    value = "pgaudit"
  }
}
resource "aws_db_instance" "this" {
  enabled_cloudwatch_logs_exports = ["postgresql", "upgrade"] # auto push to CW Logs
}

# CW Logs → Kinesis Firehose → ES
resource "aws_cloudwatch_log_subscription_filter" "rds" {
  log_group_name  = "/aws/rds/instance/prod-db/postgresql"
  filter_pattern  = ""
  destination_arn = aws_kinesis_firehose_delivery_stream.es.arn
}

# Filebeat (K8s sidecar) — ví dụ comment trong filebeat.yml
# output.elasticsearch.hosts: ["https://es.prod.internal:9200"]
# index: "rabbitmq-logs-%{+yyyy.MM.dd}"`;

export const awsInterviewQ4FlowLead =
  "Flow chuẩn: Internet → Route 53 → ALB (public subnet) → AWS Load Balancer Controller (Ingress) → Kubernetes Service (ClusterIP) → Pod. ALB terminate TLS, check auth, rồi mới forward vào cluster.";

export type AwsInterviewQ4AttackRow = {
  attack: string;
  layer: string;
  mitigation: string;
  detect: string;
};

export const awsInterviewQ4AttackRows: AwsInterviewQ4AttackRow[] = [
  {
    attack: "DDoS / Flood",
    layer: "ALB layer",
    mitigation:
      "AWS Shield Standard (free) chặn L3/L4. WAF rate-based rule >1000 req/5min/IP → block. ALB connection limit per target.",
    detect: "CloudWatch RequestCount spike → alarm → SNS",
  },
  {
    attack: "SQLi / XSS",
    layer: "Application layer qua ALB",
    mitigation:
      "AWS WAF managed: AWSManagedRulesCommonRuleSet, AWSManagedRulesSQLiRuleSet. Attach Web ACL vào ALB.",
    detect: "WAF sampled requests → CloudWatch → alert",
  },
  {
    attack: "Bypass Ingress → Pod trực tiếp",
    layer: "VPC/SG layer",
    mitigation:
      "Security Group pod chỉ allow từ ALB SG. NetworkPolicy (Calico): deny ingress trừ từ namespace ingress/controller.",
    detect: "VPC Flow Logs → CloudWatch Insights",
  },
  {
    attack: "Path traversal / API abuse",
    layer: "Ingress routing",
    mitigation:
      "Ingress rule strict path. Kyverno enforce non-root. RBAC tối thiểu cho ServiceAccount.",
    detect: "App logs → metric filter",
  },
  {
    attack: "Credential stuffing",
    layer: "ALB → App",
    mitigation: "WAF Bot Control. ALB Cognito/OIDC auth. Rate limit per IP trên /login.",
    detect: "WAF logs → Athena",
  },
  {
    attack: "TLS downgrade / expired cert",
    layer: "ALB TLS policy",
    mitigation:
      "ssl-policy: ELBSecurityPolicy-TLS13-1-2-2021-06. ACM auto-renew. HSTS qua response rule.",
    detect: "ACM expiry alert 45 ngày trước",
  },
];

export const awsInterviewQ4DefenseLayers =
  "Layer 1 — AWS Shield auto chặn L3/L4 DDoS. Layer 2 — WAF Web ACL trên ALB: SQLi/XSS + rate limit. Layer 3 — Security Group: pod chỉ nhận từ ALB SG. Layer 4 — NetworkPolicy: pod-to-pod isolation. Layer 5 — IRSA/Pod Identity: pod không có quyền nếu escape container.";

/** ─── Pod Identity (#podidentity) ─── */
export const awsPodIdentityIntro =
  "Pod trong EKS cần gọi AWS APIs (S3, Secrets Manager, DynamoDB…). Nếu không có cơ chế riêng, pod phải dùng node IAM role — mọi pod trên node chia sẻ quyền, vi phạm least privilege. IRSA và EKS Pod Identity đều giải quyết — theo hai cơ chế khác nhau.";

export const awsPodIdentityTimeline =
  "IRSA (2019): OIDC provider + STS AssumeRoleWithWebIdentity. EKS Pod Identity (Nov 2023): mapping namespace/SA → role trong control plane; trust policy đơn giản với Service pods.eks.amazonaws.com — recommended trên AWS docs.";

export type AwsIrsaPodIdRow = { crit: string; irsa: string; podId: string };

export const awsIrsaVsPodIdentityRows: AwsIrsaPodIdRow[] = [
  { crit: "Setup phức tạp", irsa: "Cao — OIDC + trust hardcode", podId: "Thấp — một lệnh association" },
  {
    crit: "IAM Trust Policy",
    irsa: "AssumeRoleWithWebIdentity + OIDC URL + sub",
    podId: "AssumeRole + TagSession + Service pods.eks.amazonaws.com",
  },
  {
    crit: "Multi-cluster",
    irsa: "N cluster = N OIDC = N trust",
    podId: "Một role dùng lại nhiều cluster",
  },
  {
    crit: "Cross-account",
    irsa: "Native qua trust policy",
    podId: "Cần thêm bước, phức tạp hơn",
  },
  {
    crit: "Cluster rotation",
    irsa: "OIDC URL đổi → update trust",
    podId: "Association re-bind, ít đụng IAM hơn",
  },
  { crit: "Fargate", irsa: "Yes", podId: "Chưa (tính đến 2024)" },
  { crit: "Addon", irsa: "Built-in webhook", podId: "eks-pod-identity-agent" },
  {
    crit: "Project dùng",
    irsa: "ESO, Loki, cross-account",
    podId: "go-api, VMAgent, workload mới",
  },
];

export const awsPodIdentityTerraformIrsaSnippet = `# IRSA — OIDC + trust theo sub
resource "aws_iam_openid_connect_provider" "eks" {
  client_id_list  = ["sts.amazonaws.com"]
  thumbprint_list = [data.tls_certificate.eks.certificates[0].sha1_fingerprint]
  url               = aws_eks_cluster.prod.identity[0].oidc[0].issuer
}

data "aws_iam_policy_document" "irsa_assume" {
  statement {
    actions = ["sts:AssumeRoleWithWebIdentity"]
    principals {
      type        = "Federated"
      identifiers = [aws_iam_openid_connect_provider.eks.arn]
    }
    condition {
      test     = "StringEquals"
      variable = "\${aws_iam_openid_connect_provider.eks.url}:sub"
      values   = ["system:serviceaccount:go-api:go-api-sa"]
    }
  }
}`;

export const awsPodIdentityTerraformPodIdSnippet = `# Pod Identity — trust generic
data "aws_iam_policy_document" "pod_identity_assume" {
  statement {
    actions = ["sts:AssumeRole", "sts:TagSession"]
    principals {
      type        = "Service"
      identifiers = ["pods.eks.amazonaws.com"]
    }
  }
}

resource "aws_eks_addon" "pod_identity" {
  cluster_name = aws_eks_cluster.prod.name
  addon_name   = "eks-pod-identity-agent"
}

resource "aws_eks_pod_identity_association" "go_api" {
  cluster_name    = aws_eks_cluster.prod.name
  namespace       = "go-api"
  service_account = "go-api-sa"
  role_arn        = aws_iam_role.go_api.arn
}`;

export const awsPodIdentityMigrationIrsa: string[] = [
  "External Secrets Operator — Secrets Manager",
  "Loki S3 backend, Tempo traces bucket",
  "Cross-account (staging → prod S3)",
  "Fargate-based workloads",
];

export const awsPodIdentityMigrationPodId: string[] = [
  "go-api, api-app — S3 read, SSM",
  "VMAgent — CloudWatch, S3 queue",
  "Karpenter, ALB Ingress Controller",
  "Workload mới — default",
];

export const awsPodIdentityRuleOfThumb =
  "Pod Identity cho workload mới cùng account. IRSA khi cross-account hoặc Fargate. Dài hạn: migrate IRSA khi hết dependency cross-account.";

export const awsPodIdentityDiagramNote =
  "Wiki HTML có sơ đồ so sánh IRSA vs EKS Pod Identity (flow lớn). Trang React giữ bảng quyết định + Terraform song song — đủ semantic để phỏng vấn.";

/** ─── Grafana (#grafana) ─── */
export const awsGrafanaWikiDiagramNote =
  "Wiki gốc có sơ đồ Grafana Operator ~920×480 (Git → Flux → Operator → Grafana + Prometheus/Loki/Tempo/Alloy). Ở đây giữ prose + bảng + Helm snippet; xem HTML wiki nếu cần pixel-level diagram.";

export const awsGrafanaCloudBullets: string[] = [
  "Free tier: 10k series, 50GB logs/traces",
  "Alloy push ra ngoài VPC qua HTTPS",
  "Retention/dashboard version control hạn chế",
  "Scale → giá tăng nhanh; dữ liệu ra ngoài VPC (compliance)",
];

export const awsGrafanaSelfHostedBullets: string[] = [
  "Grafana, Prometheus, Loki, Tempo trong cluster — data không rời VPC",
  "Dashboards/datasources/alerts = CRD → GitOps (Flux)",
  "Retention kiểm soát (Loki compactor, Prometheus TSDB)",
  "Cost chủ yếu EBS/S3; tradeoff: vận hành HA/upgrade/backup",
];

export type AwsGrafanaCompareRow = { label: string; cloud: string; self: string };

export const awsGrafanaCloudVsSelfRows: AwsGrafanaCompareRow[] = [
  { label: "Cost @ ~50k series", cloud: "~$99/mo", self: "~$20/mo (EBS+S3)" },
  { label: "Dashboard GitOps", cloud: "Click-ops UI", self: "GrafanaDashboard CRD" },
  { label: "Data locality", cloud: "Ra ngoài VPC", self: "In-VPC" },
  { label: "Setup time", cloud: "~5 phút", self: "~2h + ops" },
  { label: "Alerts", cloud: "UI", self: "GrafanaAlertRule CRD" },
];

export const awsGrafanaMigrationSteps: string[] = [
  "Deploy Grafana Operator + Grafana instance (HelmRelease/Flux)",
  "Export dashboard từ Cloud → GrafanaDashboard CRD",
  "kube-prometheus-stack (tắt Grafana bundled)",
  "Loki + Alloy → in-cluster Loki thay Cloud",
  "Tempo + OTLP trong app",
  "GrafanaDatasource CRD → Prometheus/Loki/Tempo",
  "GrafanaAlertRule CRD → Git",
  "Cutover: dừng push Alloy ra Cloud",
];

export const awsGrafanaHelmSnippet = `# Grafana Operator + instance (rút gọn)
helmRelease: grafana-operator
chart: grafana-operator/grafana-operator
---
apiVersion: grafana.integreatly.org/v1beta1
kind: Grafana
metadata:
  name: prod-grafana
  labels: { dashboards: prod }
spec:
  deployment: { spec: { replicas: 2 } }
  config:
    server: { root_url: https://grafana.gitops.duyne.me }
---
# kube-prometheus-stack: grafana.enabled: false
# loki: storage S3 IRSA cho chunks`;

export const awsGrafanaLokiIrsaNote =
  "Loki/Tempo S3 backend cần IRSA: service account annotate IAM role s3:PutObject vào bucket chunks/traces.";

/** ─── Vector (#vector) ─── */
export const awsVectorIntro =
  "Project dùng Grafana Alloy (metrics + logs + traces). Vector (Rust) là alternative throughput cao, footprint thấp; cả hai là unified agent — thay Promtail + Fluent Bit + OTel collector rời.";

export const awsVectorWikiDiagramNote =
  "Wiki có sơ đồ pipeline Vector ~960×400 (sources → VRL transforms → sinks). Dưới đây là bảng so sánh đầy đủ.";

export type AwsVectorCompareRow = {
  crit: string;
  vector: string;
  alloy: string;
  fluent: string;
  logstash: string;
};

export const awsVectorCompareRows: AwsVectorCompareRow[] = [
  {
    crit: "Ngôn ngữ",
    vector: "Rust",
    alloy: "Go",
    fluent: "C — rất nhẹ",
    logstash: "JVM — nặng",
  },
  {
    crit: "Memory (idle)",
    vector: "~10–30 MB",
    alloy: "~50–80 MB",
    fluent: "~1–5 MB",
    logstash: "~300–500 MB",
  },
  {
    crit: "Throughput",
    vector: "~10M ev/s (benchmark)",
    alloy: "~3–5M ev/s",
    fluent: "~1–2M ev/s",
    logstash: "~500K ev/s",
  },
  {
    crit: "Unified agent",
    vector: "metrics+logs+traces",
    alloy: "OTel-native + Loki/Tempo",
    fluent: "Logs",
    logstash: "Logs",
  },
  {
    crit: "Transforms",
    vector: "VRL type-safe",
    alloy: "River + otelcol",
    fluent: "Lua limited",
    logstash: "Grok/plugins",
  },
  {
    crit: "K8s metadata",
    vector: "kubernetes_logs source",
    alloy: "Built-in discovery",
    fluent: "K8s filter",
    logstash: "Qua Filebeat",
  },
  {
    crit: "Grafana stack",
    vector: "Neutral",
    alloy: "First-class",
    fluent: "OK",
    logstash: "ELK oriented",
  },
  {
    crit: "Dùng khi",
    vector: "High throughput, VRL phức tạp, fan-out multi sink",
    alloy: "Đã dùng Grafana stack, River quen thuộc",
    fluent: "Edge / chỉ forward log đơn giản",
    logstash: "Legacy Grok / ELK",
  },
];

/** ─── VictoriaMetrics (#victoria) ─── */
export const awsVictoriaWikiDiagramNote =
  "Wiki có architecture SVG ~960×560 (GitOps → vm-operator → VMCluster/VMAgent/VMAlert/Grafana). Phần dưới: lý do migrate + YAML mẫu.";

export const awsVictoriaManualPain: string[] = [
  "Helm per cluster → drift staging/prod",
  "vminsert/vmstorage/vmselect lệch config theo thời gian",
  "Scrape/alert rules trong ConfigMap — khó review, không GitOps chặt",
  "Ops overhead ~8h/tháng",
];

export const awsVictoriaOperatorWin: string[] = [
  "VMCluster CRD — lifecycle vminsert/storage/select",
  "VMAgent + VMServiceScrape/VMPodScrape — sharding, remote_write",
  "VMRule CRD — validate + GitOps",
  "Upgrade: đổi image tag → operator rolling",
  "ResourceSetInputProvider → parity đa môi trường",
  "Ops ~45 phút/tháng (ước lượng wiki)",
];

export const awsVictoriaInsight =
  "vm-operator gần Prometheus Operator (ServiceMonitor → VMServiceScrape, PrometheusRule → VMRule) — migration từ kube-prometheus-stack tương đối thẳng.";

export const awsVictoriaVmclusterSnippet = `apiVersion: operator.victoriametrics.com/v1beta1
kind: VMCluster
metadata:
  name: vm-prod
  namespace: monitoring
spec:
  retentionPeriod: "3"
  replicationFactor: 2
  vminsert:
    replicaCount: 2
    image: { tag: v1.101.0-cluster }
  vmstorage:
    replicaCount: 3
    storage:
      volumeClaimTemplate:
        spec:
          storageClassName: gp3
          resources: { requests: { storage: 100Gi } }
  vmselect:
    replicaCount: 2
    extraArgs:
      dedup.minScrapeInterval: 1m`;

export const awsVictoriaResourceSetBlurb =
  "Flux ResourceSet + ResourceSetInputProvider: một template VMCluster/VMAgent cho mọi env; chỉ defaultValues (replicas, storage, scrape_interval) thay đổi — tránh drift cấu hình.";

/** ─── Kyverno (#kyverno) ─── */
export const awsKyvernoWhatBody =
  "Kyverno (\"to govern\") là policy engine trong cluster — dynamic admission controller giữa kubectl/CI và etcd.";

export const awsKyvernoCoreProblem =
  "RBAC kiểm soát ai làm gì — không kiểm soát manifest deploy root, không limit, image :latest. Kyverno lấp gap đó.";

export const awsKyvernoHowIntro =
  "Request đi qua Authn/RBAC → Mutating webhook (Kyverno) → Validating webhook (Kyverno) → etcd.";

export type AwsKyvernoPolicyCard = {
  title: string;
  accent: "green" | "blue" | "orange" | "cyan";
  summary: string;
  when: string[];
};

export const awsKyvernoPolicyCards: AwsKyvernoPolicyCard[] = [
  {
    title: "Validate",
    accent: "green",
    summary: "Sai rule → Enforce block hoặc Audit log.",
    when: ["non-root", "có limits", "không :latest", "đúng namespace/env"],
  },
  {
    title: "Mutate",
    accent: "blue",
    summary: "Tự patch: seccomp, label env, default limits.",
    when: ["inject seccomp RuntimeDefault", "imagePullPolicy Always"],
  },
  {
    title: "Generate",
    accent: "orange",
    summary: "Namespace mới → NetworkPolicy/Quota/RoleBinding.",
    when: ["multi-tenant guardrails"],
  },
  {
    title: "VerifyImages",
    accent: "cyan",
    summary: "Cosign/Sigstore — chỉ image đã ký.",
    when: ["supply chain", "SOC2/PCI provenance"],
  },
];

export type AwsKyvernoAuditRow = { field: string; audit: string; enforce: string };

export const awsKyvernoAuditRows: AwsKyvernoAuditRow[] = [
  { field: "Khi vi phạm", audit: "Cho qua + PolicyReport", enforce: "403 block" },
  { field: "Cluster impact", audit: "Không dừng workload", enforce: "Deploy fail" },
  { field: "Dùng khi", audit: "Giai đoạn đầu / brownfield", enforce: "Sau khi policy đã test" },
  {
    field: "Project",
    audit: "Đang Audit — violations log, chưa block toàn phần",
    enforce: "— roadmap",
  },
];

export type AwsKyvernoGkRow = { feature: string; gatekeeper: string; kyverno: string };

export const awsKyvernoGkRows: AwsKyvernoGkRow[] = [
  { feature: "Mutation", gatekeeper: "Beta (Assign)", kyverno: "GA, YAML patch" },
  { feature: "Generation", gatekeeper: "Không native", kyverno: "Có (NetworkPolicy...)" },
  { feature: "Image verify", gatekeeper: "Extension", kyverno: "Built-in Cosign" },
  { feature: "Policy language", gatekeeper: "Rego", kyverno: "YAML native" },
  { feature: "PolicyReport", gatekeeper: "Không", kyverno: "CRD self-service" },
  { feature: "Exception TTL", gatekeeper: "Custom", kyverno: "PolicyException" },
  { feature: "Multi-platform", gatekeeper: "OPA everywhere", kyverno: "K8s only" },
];

export const awsKyvernoProjectWhy =
  "Chọn Kyverno: policy YAML trong Git; kyverno test trong CI; Cosign built-in; PolicyException có TTL. Gatekeeper hợp nếu đã đầu tư OPA cho Terraform/API.";

export type AwsKyvernoActivePolicy = {
  name: string;
  type: string;
  category: string;
  purpose: string;
};

export const awsKyvernoActivePolicies: AwsKyvernoActivePolicy[] = [
  { name: "detect-mixed-environments", type: "Validate", category: "Isolation", purpose: "Cảnh báo trộn dev/prod" },
  { name: "enforce-environment-separation", type: "Validate", category: "Isolation", purpose: "Chặn cross-environment" },
  { name: "kyverno-block-dev-in-prod", type: "Validate", category: "Isolation", purpose: "Dev workload không vào prod ns" },
  { name: "kyverno-block-prod-in-dev", type: "Validate", category: "Isolation", purpose: "Prod workload không vào dev ns" },
  { name: "require-resource-quotas", type: "Validate", category: "Cost", purpose: "Quota cho dev namespaces" },
  { name: "warn-anti-patterns", type: "Validate", category: "Best practice", purpose: ":latest, thiếu limits, auto-sync prod" },
];

export const awsKyvernoExamplePolicyYaml = `apiVersion: kyverno.io/v1
kind: ClusterPolicy
metadata:
  name: kyverno-block-dev-in-prod
spec:
  validationFailureAction: Audit
  rules:
    - name: block-dev-label-in-prod
      match:
        resources:
          namespaceSelector:
            matchLabels: { env: prod }
      validate:
        deny:
          conditions:
            - key: "{{ request.object.metadata.labels.env || '' }}"
              operator: Equals
              value: dev`;

/** ─── Repos (#repos) ─── */
export type AwsRepoCard = {
  name: string;
  desc: string;
  body: string;
  tags: string[];
};

export const awsRepoCards: AwsRepoCard[] = [
  {
    name: "gitops-infra",
    desc: "Infrastructure as Code",
    body:
      "Terraform modules đa môi trường: VPC, EKS, Karpenter, ALB Controller, ESO, observability addons, Kyverno. Remote state S3 + DynamoDB.",
    tags: ["Terraform", "AWS", "Helm", "S3 State"],
  },
  {
    name: "gitops-deploy",
    desc: "Kubernetes Manifests",
    body:
      "Kustomize base + DEV/PROD overlays, Flux Kustomization, FluxInstance, ResourceSet (monitoring, apps).",
    tags: ["Kustomize", "Flux Operator", "Kyverno", "Calico"],
  },
  {
    name: "go-api",
    desc: "Go REST API",
    body:
      "Go REST API: router, middleware, zerolog, tests, multi-arch Docker, /metrics Prometheus.",
    tags: ["Go", "Prometheus", "Docker"],
  },
  {
    name: "gitops-demo-app",
    desc: "Node.js Express",
    body:
      "Express demo: multi-stage Docker, non-root, HEALTHCHECK, patterns GitOps.",
    tags: ["Node.js", "Express", "Docker"],
  },
];
