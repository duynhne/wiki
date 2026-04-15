export type GcpNavItem = { href: string; label: string };

export const gcpNavItems: GcpNavItem[] = [
  { href: "#overview", label: "Overview" },
  { href: "#stack", label: "Tech Stack" },
  { href: "#landingzone", label: "Landing Zone" },
  { href: "#iam", label: "IAM Teams" },
  { href: "#networking", label: "Networking" },
  { href: "#sharedvpc", label: "Shared VPC" },
  { href: "#interview", label: "Interview Q&A" },
  { href: "#security", label: "Security" },
  { href: "#iac", label: "IaC" },
  { href: "#monitoring", label: "Monitoring" },
  { href: "#secrets", label: "Secrets" },
  { href: "#wif", label: "Workload Identity" },
];

export type GcpPill = { label: string; tone: "blue" | "green" | "yellow" | "red" | "cyan" | "purple" };

export const gcpHeroPills: GcpPill[] = [
  { label: "Compute Engine", tone: "blue" },
  { label: "GKE", tone: "blue" },
  { label: "Cloud Run", tone: "green" },
  { label: "Cloud Functions", tone: "green" },
  { label: "Terraform", tone: "yellow" },
  { label: "Cloud Build", tone: "yellow" },
  { label: "Cloud Armor", tone: "red" },
  { label: "VPC Service Controls", tone: "red" },
  { label: "Shared VPC", tone: "cyan" },
  { label: "Private Service Connect", tone: "cyan" },
  { label: "Cloud Interconnect", tone: "purple" },
  { label: "Identity-Aware Proxy", tone: "blue" },
];

export const gcpHeroStats = [
  { num: "4", label: "GCP Projects (hierarchy)", tone: "default" as const },
  { num: "3", label: "Shared VPC host projects", tone: "green" as const },
  { num: "100%", label: "Terraform-managed", tone: "yellow" as const },
  { num: "0", label: "Public IPs (PROD workloads)", tone: "red" as const },
];

export type GcpOverviewCard = {
  icon: string;
  title: string;
  body: string;
  accent: "default" | "green" | "yellow" | "red" | "cyan" | "purple";
};

export const gcpOverviewCards: GcpOverviewCard[] = [
  {
    icon: "🏗️",
    title: "Enterprise Landing Zone",
    body: "Resource hierarchy: Organization → Folders → Projects. Org policies, billing budgets, centralized logging sink vào BigQuery. Theo GCP Cloud Adoption Framework.",
    accent: "default",
  },
  {
    icon: "🌐",
    title: "Shared VPC Architecture",
    body: "Host project quản lý tập trung subnets, firewall rules. Service projects mount vào Shared VPC. Private Service Connect cho internal service mesh.",
    accent: "green",
  },
  {
    icon: "🔒",
    title: "Zero-Trust Security",
    body: "VPC Service Controls tạo security perimeter. Cloud Armor WAF + DDoS. Identity-Aware Proxy cho internal apps. Không có workload nào có public IP trong PROD.",
    accent: "yellow",
  },
  {
    icon: "⚡",
    title: "Hybrid Connectivity",
    body: "Cloud Interconnect (Dedicated/Partner) cho on-prem. HA VPN làm backup. Cloud DNS với DNS peering giữa VPCs và on-prem resolver.",
    accent: "red",
  },
  {
    icon: "🤖",
    title: "Infrastructure as Code",
    body: "100% Terraform với module hierarchy mirror resource hierarchy. Remote state trên GCS với object versioning. Cloud Build pipeline cho automated apply.",
    accent: "cyan",
  },
  {
    icon: "📊",
    title: "Observability",
    body: "Cloud Monitoring dashboards, log-based alerting, Cloud Trace. Security posture via Security Command Center. Cost visibility qua Billing Export → BigQuery → Looker Studio.",
    accent: "purple",
  },
];

export type GcpDesignBadge = {
  badgeClass: "badge-blue" | "badge-red" | "badge-green" | "badge-yellow" | "badge-cyan";
  shortLabel: string;
  text: string;
};

export const gcpDesignDecisions: GcpDesignBadge[] = [
  {
    shortLabel: "Shared VPC",
    badgeClass: "badge-blue",
    text: "Tách network governance (host project) khỏi workload (service projects). Networking team kiểm soát toàn bộ subnet, firewall — dev teams không thể tự mở port.",
  },
  {
    shortLabel: "VPC-SC",
    badgeClass: "badge-red",
    text: "Security perimeter bọc PROD project: Cloud Storage, BigQuery, Artifact Registry, Secret Manager. Data exfiltration bị chặn ngay cả khi IAM bị compromise.",
  },
  {
    shortLabel: "PSC",
    badgeClass: "badge-green",
    text: "Private Service Connect thay thế VPC peering. Không transitive, không IP overlap issues. GKE → Cloud SQL, Memorystore, internal APIs đều qua PSC endpoints.",
  },
  {
    shortLabel: "Org Policy",
    badgeClass: "badge-yellow",
    text: "Disable external IPs (compute.vmExternalIpAccess), restrict resource locations (gcp.resourceLocations), enforce uniform bucket-level access. Enforce tại Org level — không override được.",
  },
  {
    shortLabel: "Interconnect HA",
    badgeClass: "badge-cyan",
    text: "2 Dedicated Interconnect circuits × 2 edge availability zones = 99.99% SLA. HA VPN làm cold standby. BGP failover tự động <1 phút.",
  },
];

export type GcpStackRow = { service: string; useCase: string; detail: string; badgeClass: string; badgeText: string };

export const gcpStackCompute: GcpStackRow[] = [
  { service: "GKE Autopilot", useCase: "Production workloads", detail: "asia-southeast1", badgeClass: "badge-blue", badgeText: "asia-southeast1" },
  { service: "Compute Engine", useCase: "Bastion, build agents, legacy VMs", detail: "Spot VMs", badgeClass: "badge-green", badgeText: "Spot VMs enabled" },
  { service: "Cloud Run", useCase: "Stateless microservices, APIs", detail: "VPC egress", badgeClass: "badge-cyan", badgeText: "VPC egress via PSC" },
  { service: "Cloud Functions v2", useCase: "Event-driven, pub/sub triggers", detail: "Gen2", badgeClass: "badge-yellow", badgeText: "Gen2 (Cloud Run backed)" },
  { service: "Cloud Storage", useCase: "Terraform state, artifacts, data lake", detail: "VPC-SC", badgeClass: "badge-red", badgeText: "VPC-SC protected" },
];

export const gcpStackNetworking: GcpStackRow[] = [
  { service: "Shared VPC", useCase: "Centralized network governance", detail: "Host projects", badgeClass: "badge-green", badgeText: "Host + 4 service projects" },
  { service: "Cloud Load Balancing", useCase: "Global L7 HTTPS, regional L4 TCP", detail: "GLB + ILB", badgeClass: "badge-blue", badgeText: "GLB + ILB" },
  { service: "Private Service Connect", useCase: "Internal service endpoints", detail: "No transitive", badgeClass: "badge-cyan", badgeText: "No transitive routing" },
  { service: "Cloud Interconnect", useCase: "On-prem hybrid connectivity", detail: "HA", badgeClass: "badge-purple", badgeText: "2×10Gbps HA" },
  { service: "Cloud DNS", useCase: "Private zones + DNS peering", detail: "On-prem", badgeClass: "badge-yellow", badgeText: "On-prem forwarding" },
];

export const gcpStackSecurity: GcpStackRow[] = [
  { service: "IAM + Workload Identity", useCase: "Identity & access management", detail: "Scope", badgeClass: "badge-blue", badgeText: "Org + Project level" },
  { service: "VPC Service Controls", useCase: "Data exfiltration prevention", detail: "PROD", badgeClass: "badge-red", badgeText: "PROD perimeter" },
  { service: "Cloud Armor", useCase: "WAF + DDoS protection", detail: "Policy", badgeClass: "badge-red", badgeText: "GLB security policy" },
  { service: "Identity-Aware Proxy", useCase: "Zero-trust app access", detail: "Internal", badgeClass: "badge-cyan", badgeText: "Internal tools" },
  { service: "Secret Manager", useCase: "Secrets & credential management", detail: "CMEK", badgeClass: "badge-yellow", badgeText: "CMEK encrypted" },
];

export const gcpStackIac: GcpStackRow[] = [
  { service: "Terraform", useCase: "Infrastructure provisioning", detail: "Modules", badgeClass: "badge-yellow", badgeText: "Modules + remote GCS backend" },
  { service: "Cloud Build", useCase: "Terraform CI/CD pipeline", detail: "Triggers", badgeClass: "badge-blue", badgeText: "Trigger on PR → plan, merge → apply" },
  { service: "GitHub Actions", useCase: "App CI + Workload Identity", detail: "OIDC", badgeClass: "badge-cyan", badgeText: "OIDC → no long-lived keys" },
  { service: "Ansible", useCase: "VM config management, OS hardening", detail: "Inventory", badgeClass: "badge-purple", badgeText: "Dynamic inventory via GCP plugin" },
  { service: "Artifact Registry", useCase: "Docker images, Terraform modules", detail: "Security", badgeClass: "badge-green", badgeText: "VPC-SC + CMEK" },
];

export type GcpQuickRefColumn = {
  title: string;
  colorVar: "blue" | "green" | "red" | "yellow";
  items: string[];
};

/** Google Groups — Layer 1 (gcp-portfolio.html IAM) */
export type GcpIamGroupCard = { id: string; colorVar: string; subtitle: string };

export const gcpIamGroupCards: GcpIamGroupCard[] = [
  { id: "sre@", colorVar: "green", subtitle: "SRE / Platform" },
  { id: "dev@", colorVar: "blue", subtitle: "App Engineers" },
  { id: "data@", colorVar: "yellow", subtitle: "Data / ML" },
  { id: "security@", colorVar: "red", subtitle: "Audit / Compliance" },
  { id: "finops@", colorVar: "purple", subtitle: "Billing / Cost" },
];

export type GcpIamFolderCard = { title: string; body: string; accent: "green" | "blue" | "red" };

export const gcpIamFolderCards: GcpIamFolderCard[] = [
  {
    title: "📁 PROD folder",
    accent: "green",
    body: "sre@ → editor (scoped)\nsecurity@ → viewer (all)\ndev@ → NO folder access",
  },
  {
    title: "📁 Non-Prod folder",
    accent: "blue",
    body: "dev@ → editor (staging)\ndata@ → viewer\nsre@ → owner (full)",
  },
  {
    title: "🔒 Org Policies",
    accent: "red",
    body: "disableSAKeyCreation · requireOsLogin · No primitive roles PROD",
  },
];

export type GcpIamMatrixRow = { team: string; teamColor: string; gke: string; sql: string; gcs: string; bq: string; vm: string; sm: string };

export const gcpIamMatrixRows: GcpIamMatrixRow[] = [
  {
    team: "sre@",
    teamColor: "var(--gcp-green)",
    gke: "container.admin → cluster-admin",
    sql: "cloudsql.admin (full DBA)",
    gcs: "storage.admin all",
    bq: "bigquery.admin",
    vm: "osAdminLogin + MFA PROD",
    sm: "secretmanager.admin",
  },
  {
    team: "dev@",
    teamColor: "var(--gcp-blue)",
    gke: "container.developer → ns-developer (own ns)",
    sql: "cloudsql.client · no DROP",
    gcs: "objectCreator (app bucket)",
    bq: "❌",
    vm: "osLogin DEV only",
    sm: "secretAccessor /dev/*",
  },
  {
    team: "data@",
    teamColor: "var(--gcp-yellow)",
    gke: "container.viewer (data-ns)",
    sql: "cloudsql.viewer · SELECT only",
    gcs: "objectViewer /data/",
    bq: "dataViewer",
    vm: "❌ Denied",
    sm: "❌ Denied",
  },
  {
    team: "security@",
    teamColor: "var(--gcp-red)",
    gke: "container.viewer all ns",
    sql: "cloudsql.viewer read-only",
    gcs: "objectViewer all",
    bq: "metadataViewer",
    vm: "Describe only",
    sm: "List (no value)",
  },
  {
    team: "finops@",
    teamColor: "#a78bfa",
    gke: "❌",
    sql: "❌",
    gcs: "getBucketTagging",
    bq: "❌",
    vm: "Describe (cost labels)",
    sm: "❌",
  },
];

export type GcpSharedVpcCompareRow = { dim: string; peering: string; shared: string };

export const gcpSharedVpcCompareRows: GcpSharedVpcCompareRow[] = [
  { dim: "Routing", peering: "Non-transitive (A↔B, B↔C ≠ A↔C)", shared: "Tất cả service projects dùng chung 1 VPC → full mesh tự động" },
  { dim: "Network governance", peering: "Mỗi project tự quản firewall", shared: "Centralized — Host project team kiểm soát toàn bộ" },
  { dim: "IP overlap", peering: "Không được overlap CIDR", shared: "Không vấn đề — cùng 1 VPC" },
  { dim: "Scale", peering: "Max 25 peering per VPC", shared: "Không giới hạn service projects" },
  { dim: "Interconnect sharing", peering: "Cần replicate mỗi project", shared: "1 Interconnect → tất cả service projects dùng chung" },
];

export const gcpInterviewNatBullets = {
  noIgw: [
    "GCP VPC là global — không attach IGW. Subnet có Private Google Access để reach GCP APIs mà không cần public IP.",
    "Inbound internet: GLB + public IP → forward vào private backend. Không có “public subnet” như AWS.",
    "Outbound từ instance có public IP: route 0.0.0.0/0 qua default internet gateway (ẩn, không cần config).",
    "Outbound từ instance không có public IP: phải dùng Cloud NAT.",
  ],
  cloudNat: [
    "Attach vào Cloud Router (không attach vào subnet như AWS). Cloud Router là BGP speaker; Cloud NAT dùng Cloud Router để route.",
    "Auto-allocate external IPs hoặc reserved IP. SNAT: private IP → NAT external IP.",
    "GCP APIs không đi qua Cloud NAT — dùng Private Google Access hoặc PSC endpoint thay thế.",
  ],
};

export const gcpSecurityDefenseProse =
  "Sơ đồ dưới mô tả thứ tự kiểm soát từ Internet vào workload: Cloud Armor trên GLB → IAP (zero-trust nội bộ) → VPC Service Controls + firewall → IAM / Workload Identity → Secret Manager + CMEK + Binary Authorization.";

/** Interview Q2 — scenario table (wiki gcp-portfolio) */
export type GcpInterviewScenarioRow = { scenario: string; choice: string; reason: string };

export const gcpInterviewQ2ScenarioRows: GcpInterviewScenarioRow[] = [
  {
    scenario: "GKE + Cloud SQL + Cloud Run trong cùng org, cần share network",
    choice: "Shared VPC",
    reason: "Centralized firewall, subnet governance, Interconnect sharing",
  },
  {
    scenario: "Expose Cloud SQL cho service project khác mà không share subnet",
    choice: "PSC",
    reason: "Managed service endpoint, CIDR isolation, cross-project OK",
  },
  {
    scenario: "2 VPC cần nói chuyện, không share host project",
    choice: "VPC Peering",
    reason: "Simple 2-way routing, không transitive, CIDR không overlap",
  },
  {
    scenario: "GCP managed services (Secret Manager, GCS) từ private pod",
    choice: "PSC (all-APIs endpoint)",
    reason: "Không qua internet, không NAT, VPC-SC enforced",
  },
  {
    scenario: "N projects cần reach on-prem qua 1 Interconnect",
    choice: "Shared VPC",
    reason: "Host project owns Cloud Router + Interconnect, service projects inherit",
  },
];

export const gcpInterviewQ2AwsEquivalentNote =
  "GCP vs AWS tương đương: Shared VPC ≈ Transit Gateway (ở mức sở hữu network). PSC ≈ AWS PrivateLink. VPC Peering ≈ AWS VPC Peering (cùng giới hạn non-transitive).";

export const gcpInterviewQ3Intro =
  "Cloud SQL: bật audit/slow query flags → log tự động vào Cloud Logging → sink BigQuery hoặc Pub/Sub → ES. GKE: Fluentbit built-in (Autopilot) đưa stdout vào Cloud Logging; có thể thêm Vector/Alloy cho multi-sink tới Loki.";

export const gcpInterviewQ3CloudSqlSteps: string[] = [
  "Flags: cloudsql.enable_pgaudit, log_min_duration_statement, log_connections — log ship tự động tới Cloud Logging (không cần agent trên instance như RDS + CW agent).",
  "Log sink: Logging → BigQuery (phân tích SQL) hoặc Pub/Sub → Dataflow/Logstash → Elasticsearch.",
];

export const gcpInterviewQ3GkeSteps: string[] = [
  "GKE Autopilot: Fluentbit DaemonSet đưa stdout/stderr vào Cloud Logging; label pod để filter.",
  "RabbitMQ / sidecar: log stdout → cùng pipeline; ES self-hosted qua sink + Pub/Sub nếu cần.",
];

export const gcpInterviewQ3TerraformSnippet = `# Cloud SQL — audit + slow query
resource "google_sql_database_instance" "prod" {
  settings {
    database_flags {
      name  = "cloudsql.enable_pgaudit"
      value = "on"
    }
    database_flags {
      name  = "log_min_duration_statement"
      value = "1000"
    }
    database_flags {
      name  = "log_connections"
      value = "on"
    }
  }
}

# Log sink → BigQuery
resource "google_logging_project_sink" "cloudsql_bq" {
  name        = "cloudsql-to-bigquery"
  destination = "bigquery.googleapis.com/projects/\${var.project}/datasets/audit_logs"
  filter      = "resource.type=cloudsql_database"
}

# Log sink → Pub/Sub → ES pipeline
resource "google_logging_project_sink" "to_pubsub" {
  name        = "logs-to-pubsub"
  destination = "pubsub.googleapis.com/projects/\${var.project}/topics/logs-export"
  filter      = "resource.type=k8s_container OR resource.type=cloudsql_database"
}`;

/** Interview Q4 — GLB + Cloud Armor + private GKE (wiki gcp-portfolio) */
export const gcpInterviewQ4FlowLead =
  "GCP: Internet → Cloud Armor → GLB (HTTPS) → NEG (pod IP trực tiếp). Không cần Ingress controller riêng như AWS LBC — GLB là managed edge của GCP.";

export type GcpInterviewQ4AttackRow = {
  attack: string;
  layer: string;
  defense: string;
  detect: string;
};

export const gcpInterviewQ4AttackRows: GcpInterviewQ4AttackRow[] = [
  {
    attack: "DDoS volumetric",
    layer: "L3/L4 trước GLB",
    defense:
      "GCP DDoS Protection built-in (always-on). Cloud Armor Adaptive Protection — ML tạo rule khi anomaly.",
    detect: "Cloud Armor logs → Monitoring alert",
  },
  {
    attack: "SQLi / XSS",
    layer: "L7 qua GLB",
    defense: "Cloud Armor WAF: sqli-v33-stable, xss-v33-stable. Gắn policy vào backend service.",
    detect: "Cloud Armor sampled requests",
  },
  {
    attack: "Unauth access",
    layer: "GLB → backend",
    defense: "IAP — Google OIDC trước khi traffic tới pod; điều kiện domain/device.",
    detect: "IAP audit — rejected requests",
  },
  {
    attack: "Bypass GLB → pod",
    layer: "VPC firewall",
    defense:
      "Chỉ allow từ GLB health ranges (130.211.0.0/22, 35.191.0.0/16). deny-all-ingress priority thấp. NetworkPolicy deny-all trừ namespace ingress.",
    detect: "VPC Flow Logs → BigQuery",
  },
  {
    attack: "Malicious image",
    layer: "GKE admission",
    defense: "Binary Authorization + Artifact Analysis CVE. Kyverno chỉ cho phép image từ Artifact Registry.",
    detect: "SCC Container Threat Detection",
  },
  {
    attack: "Container escape",
    layer: "Node",
    defense: "GKE Autopilot hardened — COS, Shielded VM, gVisor tùy workload. Node SA tối thiểu.",
    detect: "SCC GKE Threat Detection → Pub/Sub",
  },
  {
    attack: "Data exfil",
    layer: "VPC-SC",
    defense: "VPC Service Controls — exfil BigQuery/GCS ra ngoài perimeter bị chặn dù IAM hợp lệ.",
    detect: "SCC anomalous access",
  },
];

export const gcpInterviewQ4DefenseShort =
  "L1 GCP DDoS built-in. L2 Cloud Armor WAF. L3 IAP. L4 Firewall + NetworkPolicy. L5 Binary Auth + Kyverno. L6 VPC-SC. L7 Workload Identity (không JSON key).";

/** Interview Q5 — quick reference table (wiki) */
export type GcpInterviewQ5Row = { scenario: string; solution: string; avoid: string };

export const gcpInterviewQ5Rows: GcpInterviewQ5Row[] = [
  {
    scenario: "GKE pod gọi GCP APIs (Secret Manager, GCS) không qua internet",
    solution: "PSC endpoint + Cloud DNS override *.googleapis.com",
    avoid: "Cloud NAT ($/GB) cho Google APIs",
  },
  {
    scenario: "N projects share subnet + firewall",
    solution: "Shared VPC (host owns network)",
    avoid: "VPC Peering N², non-transitive",
  },
  {
    scenario: "Expose Cloud SQL cho project khác, CIDR overlap",
    solution: "PSC (psc-cloudsql)",
    avoid: "Peering (CIDR phải unique)",
  },
  {
    scenario: "Internet → GKE private pod",
    solution: "GLB HTTPS + Cloud Armor + IAP",
    avoid: "NodePort/LoadBalancer trực tiếp (bypass WAF)",
  },
  {
    scenario: "Pull image Artifact Registry private",
    solution: "PSC + node SA artifactregistry.reader",
    avoid: "Public registry không kiểm soát",
  },
  {
    scenario: "On-prem → GCP bandwidth cao",
    solution: "Dedicated Interconnect + HA VPN standby",
    avoid: "Chỉ HA VPN (latency biến thiên)",
  },
  {
    scenario: "SSH không bastion public",
    solution: "IAP TCP tunneling (gcloud compute ssh --tunnel-through-iap)",
    avoid: "Public IP + SSH",
  },
  {
    scenario: "Cloud SQL credential không key file",
    solution: "Workload Identity → cloudsql.client",
    avoid: "JSON key trên pod",
  },
  {
    scenario: "Chống exfil khi IAM compromise",
    solution: "VPC Service Controls perimeter",
    avoid: "Chỉ IAM (key theft bypass)",
  },
  {
    scenario: "Multi-env không drift",
    solution: "Flux ResourceSet — 1 template, defaultValues theo env",
    avoid: "Helm values copy-paste mỗi env",
  },
];

/** Monitoring — VictoriaMetrics migration (wiki #monitoring, semantic tier: prose + bảng; SVG lớn xem wiki HTML) */
export const gcpMonitoringSectionTitle = "VictoriaMetrics — Cluster → Operator Migration on GCP";

export const gcpMonitoringHelmPainBullets: string[] = [
  "Nhiều file Helm values dev/staging/prod — drift khó phát hiện.",
  "vminsert/vmstorage/vmselect replica khác nhau từng env — dễ nhầm toán.",
  "Upgrade Helm tuần tự từng cluster — sequence sai có thể split-brain vmstorage.",
  "Scrape rules trong ConfigMap thủ công — không validation, khó review diff.",
  "Metric GCP (Cloud SQL, Cloud Run, Pub/Sub) scrape riêng — maintenance ~8h/tháng.",
];

export const gcpMonitoringOperatorWinBullets: string[] = [
  "VMCluster CRD — operator quản lifecycle, rolling upgrade zero-downtime.",
  "VMServiceScrape / VMPodScrape — discover theo label K8s, schema validated.",
  "VMRule trong Git — alert validated khi apply, drift được operator sửa.",
  "VMAgent với WIF — không file SA key; Flux ResourceSet giữ parity mọi env.",
  "Vận hành giảm mạnh (~45 phút/tháng vs ~8 giờ) khi chuẩn hóa GitOps.",
];

export type GcpMonitoringCompareRow = {
  component: string;
  aws: string;
  gcp: string;
  why: string;
};

export const gcpMonitoringAwsVsGcpRows: GcpMonitoringCompareRow[] = [
  {
    component: "vmstorage disk",
    aws: "gp3 · EBS",
    gcp: "premium-rwo · PD-SSD",
    why: "Autopilot chỉ RWO; premium-rwo đủ IOPS cho write-heavy vmstorage.",
  },
  {
    component: "VMAgent identity",
    aws: "IRSA — annotation EKS → IAM role",
    gcp: "WIF — annotation iam.gke.io/gcp-service-account",
    why: "Cùng pattern không key file; binding Terraform workloadIdentityUser.",
  },
  {
    component: "VMAgent queue",
    aws: "S3 persistent queue",
    gcp: "GCS persistent queue",
    why: "remoteWrite.persistentQueue hỗ trợ cả S3 và GCS.",
  },
  {
    component: "GCP-managed metrics",
    aws: "CloudWatch exporter",
    gcp: "Stackdriver exporter + monitoring.viewer",
    why: "Rate limit API — thường interval 60s trong VMServiceScrape.",
  },
  {
    component: "Grafana access",
    aws: "ALB + ACM + Cognito/OIDC",
    gcp: "ILB L7 + IAP + Google OIDC",
    why: "IAP thay lớp auth edge (BeyondCorp) trước Grafana.",
  },
  {
    component: "Security findings",
    aws: "Security Hub → SNS → Alertmanager",
    gcp: "SCC Premium → Pub/Sub → webhook",
    why: "Cùng flow cảnh báo; khác dịch vụ quản lý.",
  },
  {
    component: "Billing alerts",
    aws: "Cost Explorer → CloudWatch alarm",
    gcp: "Billing Export → BigQuery + VMRule",
    why: "Dữ liệu chi phí đầy đủ trong BQ; có thể alert metric billing qua VMRule.",
  },
];

export const gcpMonitoringWikiDiagramNote =
  "Wiki HTML có thêm sơ đồ VMCluster full (~1020×620) và pipeline Vector/Fluentbit — không nhúng nguyên văn để giữ bundle nhẹ; bảng và bullet phía trên giữ đúng semantics (Tier A).";

/** Secrets — OpenBao/Vault vs SM + ESO (wiki #secrets) */
export type GcpSecretsCompareRow = {
  criterion: string;
  sm: string;
  vault: string;
  eso: string;
};

export const gcpSecretsCompareRows: GcpSecretsCompareRow[] = [
  { criterion: "Dynamic secrets", sm: "Chỉ static", vault: "Cloud SQL, IAM, PKI — TTL từng lease", eso: "Phụ thuộc backend" },
  { criterion: "WIF / GKE auth", sm: "Native — annotation", vault: "K8s auth method", eso: "Dùng WIF cho SM backend" },
  { criterion: "Secret versioning", sm: "Có rollback", vault: "KV v2 versioned", eso: "remoteRef.version" },
  { criterion: "Cross-cloud", sm: "GCP only", vault: "Gom nhiều cloud / on-prem", eso: "Multi-store" },
  { criterion: "Audit trail", sm: "Cloud Audit Logs", vault: "Vault audit log", eso: "Events trên ExternalSecret" },
  { criterion: "Emergency revoke", sm: "Disable version", vault: "lease revoke-prefix", eso: "N/A" },
  { criterion: "Cost / Ops", sm: "Managed, per-call", vault: "Self-hosted — vận hành HA", eso: "Open-source operator" },
];

export const gcpSecretsIntro =
  "Secret Manager đủ cho static secrets và WIF-native. OpenBao/Vault khi cần dynamic secrets, cross-cloud, policy chi tiết hơn IAM. External Secrets Operator là bridge chuẩn từ store → Kubernetes Secret.";

export const gcpSecretsArchitectureNote =
  "Wiki có sơ đồ OpenBao + ESO + SM trên GKE; ở đây giữ bảng so sánh và luồng vận hành tương đương Tier A.";

/** Workload Identity — wiki #wif */
export type GcpWifCompareRow = { label: string; awsIrsa: string; awsPodId: string; gcp: string };

export const gcpWifCompareRows: GcpWifCompareRow[] = [
  { label: "Intercept", awsIrsa: "Webhook inject token", awsPodId: "Agent DaemonSet IMDS", gcp: "GKE Metadata Server" },
  { label: "Token exchange", awsIrsa: "STS AssumeRoleWithWebIdentity", awsPodId: "EKS → STS", gcp: "Cloud STS token exchange" },
  { label: "Trust config", awsIrsa: "IAM trust OIDC", awsPodId: "pod_identity_association", gcp: "IAM binding workloadIdentityUser" },
  { label: "SA annotation", awsIrsa: "eks.amazonaws.com/role-arn", awsPodId: "Không cần", gcp: "iam.gke.io/gcp-service-account" },
  { label: "DaemonSet needed", awsIrsa: "Không", awsPodId: "eks-pod-identity-agent", gcp: "Built-in GKE (metadata server)" },
  { label: "Token TTL", awsIrsa: "24h projected", awsPodId: "1h", gcp: "1h" },
];

export const gcpWifIntro =
  "Workload Identity bind Kubernetes ServiceAccount với GCP Service Account qua OIDC: metadata server trên node intercept, exchange token qua Cloud STS — không cần JSON key trên pod.";

export const gcpTerraformLabelsSnippet = `locals {
  default_labels = {
    (basename(abspath(path.module))) = var.name
    "terraform-module" = basename(abspath(path.module))
    "product"          = var.product
    "team"             = var.team
    "environment"      = var.environment
  }
  merged_labels = merge(local.default_labels, var.labels)
}`;

export const gcpQuickRefColumns: GcpQuickRefColumn[] = [
  {
    title: "Compute",
    colorVar: "blue",
    items: ["GKE Autopilot", "Compute Engine", "Cloud Run", "Cloud Functions v2", "Batch"],
  },
  {
    title: "Storage & Data",
    colorVar: "green",
    items: ["Cloud Storage", "Cloud SQL (HA)", "Memorystore (Redis)", "BigQuery", "Pub/Sub"],
  },
  {
    title: "Security",
    colorVar: "red",
    items: ["IAM + Org Policy", "VPC Service Controls", "Cloud Armor", "Identity-Aware Proxy", "Secret Manager (CMEK)"],
  },
  {
    title: "Ops & Observability",
    colorVar: "yellow",
    items: ["Cloud Monitoring", "Cloud Logging", "Cloud Trace", "Security Command Center", "Billing Export → BQ"],
  },
];
