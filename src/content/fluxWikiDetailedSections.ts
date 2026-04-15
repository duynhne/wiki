/** Section bodies + code excerpts — flux-operator-kyverno.html */

export type FluxWikiCicdPhase = { label: string; title: string; body: string };

export type FluxTimeDeliveryMatrixRow = {
  industry: string;
  window: string;
  cron: string;
  duration: string;
};

export type FluxWikiSectionDetail = {
  id: string;
  sectionNum: string;
  title: string;
  paragraphs: string[];
  codeBlocks?: { filename: string; code: string }[];
  /** PR → prod phases (wiki #cicd) */
  cicdPhases?: FluxWikiCicdPhase[];
  /** Industry / cron matrix (wiki #time-delivery) */
  timeDeliveryMatrix?: FluxTimeDeliveryMatrixRow[];
};

export const fluxWikiDetailedSections: FluxWikiSectionDetail[] = [
  {
    id: "d2-infra",
    sectionNum: "01b — D2-INFRA",
    title: "d2-infra — Kyverno as Cluster Add-on",
    paragraphs: [
      "Kyverno sống trong d2-infra, không phải d2-apps hay d2-fleet. Platform team sở hữu repo này, reconcile với cluster admin permission. Kyverno policies là cluster-scoped — chỉ platform team mới được sửa.",
      "Kustomization cho policies phụ thuộc HelmRelease Kyverno (dependsOn) để tránh apply policy trước khi admission webhook sẵn sàng.",
    ],
    codeBlocks: [
      {
        filename: "d2-infra/components/kyverno/helmrelease.yaml",
        code: `apiVersion: helm.toolkit.fluxcd.io/v2
kind: HelmRelease
metadata:
  name: kyverno
  namespace: kyverno
spec:
  interval: 1h
  chart:
    spec:
      chart: kyverno
      version: "3.3.x"
      sourceRef:
        kind: HelmRepository
        name: kyverno
        namespace: flux-system
  install:
    crds: CreateReplace
  valuesFrom:
    - kind: ConfigMap
      name: kyverno-values
    - kind: ConfigMap
      name: kyverno-values-env
      optional: true
  values:
    admissionController:
      replicas: 3`,
      },
      {
        filename: "d2-infra/components/kyverno/kustomization.yaml",
        code: `apiVersion: kustomize.toolkit.fluxcd.io/v1
kind: Kustomization
metadata:
  name: kyverno-policies
  namespace: flux-system
spec:
  interval: 10m
  dependsOn:
    - name: kyverno
  sourceRef:
    kind: OCIRepository
    name: d2-infra
  path: "./components/kyverno/policies"
  prune: true
  wait: true`,
      },
    ],
  },
  {
    id: "generic-helm-chart",
    sectionNum: "01c — D2-APPS",
    title: "d2-apps — ResourceSet delivers apps, NOT manual HelmRelease",
    paragraphs: [
      "Pattern thực tế: d2-fleet dùng ResourceSet để deliver toàn bộ d2-apps. Dev không tạo HelmRelease trực tiếp trên cluster — chỉ commit vào d2-apps; CI đóng gói OCI artifact per tenant; ResourceSet trong d2-fleet tạo OCIRepository + Kustomization per tenant.",
      "Mỗi tenant có OCI artifact riêng (oci://ghcr.io/org/d2-apps/<tenant>). Kustomization trỏ ./staging hoặc ./production trong artifact.",
    ],
    codeBlocks: [
      {
        filename: "d2-fleet/tenants/apps.yaml (rút gọn)",
        code: `apiVersion: fluxcd.controlplane.io/v1
kind: ResourceSet
metadata:
  name: apps
  namespace: flux-system
spec:
  dependsOn:
    - apiVersion: kustomize.toolkit.fluxcd.io/v1
      kind: Kustomization
      name: infra-configs
      namespace: monitoring
      ready: true
  inputs:
    - tenant: "frontend"
      tag: "\${ARTIFACT_TAG}"
      environment: "\${ENVIRONMENT}"
  resources:
    - apiVersion: v1
      kind: Namespace
      metadata:
        name: "<< inputs.tenant >>"`,
      },
    ],
  },
  {
    id: "kind-bootstrap",
    sectionNum: "02 — KIND",
    title: "Kind Cluster — Local Dev & CI Bootstrap",
    paragraphs: [
      "Dùng Kind để test stack locally trước khi push EKS/GKE. Config dưới đây mô phỏng production với port mapping cho ingress.",
    ],
    codeBlocks: [
      {
        filename: "ci/kind-config.yaml",
        code: `apiVersion: kind.x-k8s.io/v1alpha4
kind: Cluster
name: platform-local
nodes:
  - role: control-plane
    kubeadmConfigPatches:
      - |
        kind: InitConfiguration
        nodeRegistration:
          kubeletExtraArgs:
            node-labels: "ingress-ready=true"
    extraPortMappings:
      - containerPort: 80
        hostPort: 8080
      - containerPort: 443
        hostPort: 8443

  - role: worker
  - role: worker

featureGates:
  ValidatingAdmissionPolicy: true

networking:
  podSubnet: "10.244.0.0/16"
  serviceSubnet: "10.96.0.0/16"`,
      },
      {
        filename: "ci/bootstrap.sh",
        code: `#!/usr/bin/env bash
set -euo pipefail

echo "==> Creating Kind cluster..."
kind create cluster --config=ci/kind-config.yaml --wait 60s

echo "==> Installing Flux Operator (via Helm)..."
helm repo add controlplane https://controlplaneio-fluxcd.github.io/charts
helm repo update

helm upgrade --install flux-operator controlplane/flux-operator \\
  --namespace flux-system \\
  --create-namespace \\
  --wait

echo "==> Deploying platform chart (staging mode)..."
helm upgrade --install platform ./platform-chart \\
  --namespace flux-system \\
  --create-namespace \\
  -f ./platform-chart/values.yaml \\
  -f ./platform-chart/values-staging.yaml \\
  --set global.environment=local \\
  --set fluxOperator.instance.sync.kind=GitRepository \\
  --set fluxOperator.instance.sync.url=https://github.com/your-org/fleet.git \\
  --set policies.validationFailureAction=Audit \\
  --wait --timeout=10m

echo "==> Waiting for Kyverno to be ready..."
kubectl wait --for=condition=Available \\
  deployment/kyverno-admission-controller \\
  -n kyverno --timeout=300s

echo "==> Checking FluxReport..."
kubectl get fluxreport -n flux-system -o yaml

echo "✅ Platform stack is ready!"`,
      },
    ],
  },
  {
    id: "fluxinstance",
    sectionNum: "03 — FLUXINSTANCE",
    title: "FluxInstance — Lifecycle Management",
    paragraphs: [
      "FluxInstance CR thay thế flux bootstrap. Flux Operator deploy controllers, cấu hình sync source; Flux tự quản lý chính nó.",
      "Staging dùng tag latest; production dùng latest-stable — không cần Kustomize overlays cho hai môi trường.",
    ],
    codeBlocks: [
      {
        filename: "templates/flux-operator/fluxinstance.yaml (rút gọn)",
        code: `apiVersion: fluxcd.controlplane.io/v1
kind: FluxInstance
metadata:
  name: flux
  namespace: flux-system
spec:
  distribution:
    version: "2.x.x"
    artifact: "oci://ghcr.io/controlplaneio-fluxcd/flux-operator-manifests"
  components:
    - source-controller
    - kustomize-controller
    - helm-controller
  cluster:
    type: kubernetes
    multitenant: true
  sync:
    kind: OCIRepository
    url: oci://ghcr.io/org/d2-fleet
    ref: latest-stable
    path: "./clusters/prod"
  commonMetadata:
    labels:
      managed-by: "flux-operator"`,
      },
    ],
  },
  {
    id: "gitless",
    sectionNum: "04 — GITLESS",
    title: "OCI Artifacts — Delivery Pipeline",
    paragraphs: [
      "Git vẫn là source of truth cho developer, nhưng delivery path không đi qua Git: CI build và push OCI artifacts — Flux pull từ registry. Git outage không chặn deployment.",
      "Sơ đồ rút gọn ở trên (Gitless pipeline) bổ sung cho full D2 diagram — cùng semantics: push artifact → verify → apply.",
    ],
  },
  {
    id: "resourceset",
    sectionNum: "05 — RESOURCESET",
    title: "ResourceSet — Tenant provisioning",
    paragraphs: [
      "ResourceSet là “Helm cho Flux resources”: template + inputs. Thay Kustomize overlay copy-paste hoặc Kyverno generate hàng loạt object — thêm tenant trong values, Helm upgrade, ResourceSet tạo namespace, SA, NetworkPolicy, OCIRepository, Kustomization.",
      "copyFrom annotation sao chép Secret/ConfigMap từ flux-system sang tenant — native Flux Operator, không cần Kyverno clone.",
    ],
  },
  {
    id: "ephemeral",
    sectionNum: "06 — EPHEMERAL",
    title: "Ephemeral environments từ PR",
    paragraphs: [
      "Gắn label deploy/flux-preview trên GitHub PR: ResourceSetInputProvider tạo preview namespace, HelmRelease với image tag = commit SHA. PR merge/close → dọn resource.",
      "Kyverno cho preview thường Audit thay vì Enforce để image mới nhất chưa ký đủ vẫn deploy được trong khi PolicyReport ghi nhận violation.",
    ],
  },
  {
    id: "kyverno",
    sectionNum: "07 — KYVERNO",
    title: "Kyverno layers — validate / enforce",
    paragraphs: [
      "Với Flux Operator multitenant: cross-namespace reference bị chặn native. Kyverno tập trung validate image registry, require labels, và PolicyException cho preview.",
    ],
    codeBlocks: [
      {
        filename: "policy ví dụ — require tenant label",
        code: `apiVersion: kyverno.io/v1
kind: ClusterPolicy
metadata:
  name: require-tenant-label
spec:
  validationFailureAction: Enforce
  rules:
    - name: check-labels
      match:
        any:
          - resources:
              kinds:
                - Pod
      validate:
        message: "tenant label required"
        pattern:
          metadata:
            labels:
              app.kubernetes.io/part-of: "?*"`,
      },
      {
        filename: "templates/policies/deployment-audit.yaml",
        code: `# Kustomization phải có SHA annotation — audit trail sau time-gate
apiVersion: kyverno.io/v1
kind: ClusterPolicy
metadata:
  name: require-deployment-sha
  annotations:
    policies.kyverno.io/category: Compliance
spec:
  validationFailureAction: Audit
  background: true
  rules:
    - name: require-sha-annotation
      match:
        any:
          - resources:
              kinds: ["Kustomization"]
              namespaces: ["team-*"]
      validate:
        message: "Missing deployment SHA — was it deployed via time-gate?"
        pattern:
          metadata:
            annotations:
              deployment.company.com/sha: "?*"
              deployment.company.com/deployed-at: "?*"`,
      },
    ],
  },
  {
    id: "fluxreport",
    sectionNum: "08 — FLUXREPORT",
    title: "FluxReport — Aggregated health",
    paragraphs: [
      "FluxReport CR gom sync status, components, drift — quan sát tập trung. Kết hợp PolicyReport (Kyverno) và notification để alert Slack/PagerDuty.",
    ],
  },
  {
    id: "cicd",
    sectionNum: "09 — CI/CD",
    title: "Full Pipeline — From PR to Production",
    paragraphs: [
      "Luồng đầy đủ: PR mở label deploy/flux-preview → preview env; review PolicyReport Audit; merge → CI đẩy OCI :latest + Cosign; staging FluxInstance sync; git tag → :latest-stable → production Kyverno Enforce + FluxReport Slack.",
    ],
    cicdPhases: [
      {
        label: "DEV",
        title: "PR opened → label deploy/flux-preview",
        body: "CI build image theo commit SHA → GHCR. ResourceSetInputProvider tạo preview namespace + HelmRelease. URL dạng pr-42.preview.example.com.",
      },
      {
        label: "REVIEW",
        title: "Code review + preview validation",
        body: "Kyverno PolicyReport (Audit) trên preview; mỗi push nâng HelmRelease.",
      },
      {
        label: "MERGE",
        title: "PR merge → OCI :latest",
        body: "flux push artifact …:latest; Cosign keyless sign; ResourceSet prune preview.",
      },
      {
        label: "STAGING",
        title: "Staging FluxInstance sync :latest",
        body: "OCIRepository detect tag; verify Cosign; Kyverno Audit; FluxReport xác nhận healthy.",
      },
      {
        label: "RELEASE",
        title: "git tag v* → :latest-stable",
        body: "Production FluxInstance sync :latest-stable; Kyverno Enforce; thông báo Slack từ FluxReport/Alert.",
      },
    ],
    codeBlocks: [
      {
        filename: ".github/workflows/flux-artifact-cd.yml (pattern)",
        code: `name: flux-artifact-cd
on:
  push:
    branches: [main]
  pull_request:
    types: [opened, synchronize, labeled]

permissions:
  contents: read
  id-token: write
  packages: write

jobs:
  build-push-sign:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Login to GHCR
        uses: docker/login-action@v3
        with:
          registry: ghcr.io
          username: \${{ github.actor }}
          password: \${{ secrets.GITHUB_TOKEN }}

      - name: Push Flux OCI artifact (path = fleet manifests)
        run: |
          flux push artifact oci://ghcr.io/\${{ github.repository_owner }}/fleet:\${{ github.sha }} \\
            --path=./clusters/staging \\
            --source=\${{ github.repository }} \\
            --revision=\${{ github.sha }}

      - name: Cosign sign (keyless)
        uses: sigstore/cosign-installer@v3
      - run: |
          DIGEST=$(crane digest ghcr.io/\${{ github.repository_owner }}/fleet:\${{ github.sha }})
          cosign sign --yes ghcr.io/\${{ github.repository_owner }}/fleet@$DIGEST`,
      },
      {
        filename: "One-shot platform install (wiki callout)",
        code: `helm upgrade --install platform ./platform-chart \\
  -f values-production.yaml \\
  --namespace flux-system --create-namespace`,
      },
    ],
  },
  {
    id: "time-delivery",
    sectionNum: "10 — TIME",
    title: "ResourceSet + Cron — Controlled deployment windows",
    paragraphs: [
      "Trong môi trường highly regulated (fintech, banking, healthcare), deployment phải tuân CAB windows, tránh peak business, và có audit trail đầy đủ.",
      "Flux Operator: ResourceSetInputProvider chỉ fetch commit SHA mới trong cửa sổ được phép. Ngoài window, GitRepository vẫn pin SHA cũ — cluster không đổi dù code đã merge (khác suspend/resume thủ công).",
      "Core mechanism: ResourceSet sinh GitRepository + Kustomization động; InputProvider reconcile theo schedule — ref.commit = inputs.sha. Ngoài window InputProvider không lấy SHA mới.",
      "Nhiều mục trong schedule[] là OR: primary window + emergency window trong cùng một InputProvider.",
      "Hành vi ngoài window: InputProvider không fetch SHA mới; GitRepository giữ pin — cluster bất biến.",
    ],
    timeDeliveryMatrix: [
      { industry: "Fintech / Banking", window: "Ngoài giờ giao dịch", cron: "0 22 * * 1-5", duration: "4h (22:00–02:00)" },
      { industry: "E-commerce", window: "Low-traffic hours", cron: "0 3 * * *", duration: "3h (03:00–06:00)" },
      { industry: "Healthcare", window: "Weekly maintenance", cron: "0 2 * * 0", duration: "6h (Sun 02:00)" },
      { industry: "SRE / Platform", window: "Business hours only", cron: "0 9 * * 1-5", duration: "8h (09:00–17:00)" },
      { industry: "Multi-region", window: "Follow-the-sun", cron: "0 8 * * 1-5", duration: "8h per TZ" },
    ],
    codeBlocks: [
      {
        filename: "templates/time-delivery/branch-input-provider.yaml",
        code: `apiVersion: fluxcd.controlplane.io/v1
kind: ResourceSetInputProvider
metadata:
  name: payments-app-main
  namespace: team-payments
  labels:
    app.kubernetes.io/name: payments-app
  annotations:
    fluxcd.controlplane.io/reconcileEvery: "10m"
    fluxcd.controlplane.io/reconcileTimeout: "1m"
spec:
  schedule:
    - cron: "0 9 * * 1-5"
      timeZone: "Asia/Ho_Chi_Minh"
      window: 8h
    - cron: "0 10 * * 6"
      timeZone: "Asia/Ho_Chi_Minh"
      window: 4h
  type: GitHubBranch
  url: https://github.com/your-org/payments-app
  secretRef:
    name: gh-app-auth
  filter:
    includeBranch: "^main$"
  defaultValues:
    env: production`,
      },
      {
        filename: "templates/time-delivery/tag-input-provider.yaml",
        code: `apiVersion: fluxcd.controlplane.io/v1
kind: ResourceSetInputProvider
metadata:
  name: payments-app-release
  namespace: team-payments
  labels:
    app.kubernetes.io/name: payments-app
spec:
  schedule:
    - cron: "0 22 * * 2,4"
      timeZone: "Asia/Ho_Chi_Minh"
      window: 4h
  type: GitHubTag
  url: https://github.com/your-org/payments-app
  secretRef:
    name: gh-app-auth
  filter:
    semver: ">=1.0.0"
    limit: 1`,
      },
      {
        filename: "templates/time-delivery/oci-input-provider.yaml",
        code: `apiVersion: fluxcd.controlplane.io/v1
kind: ResourceSetInputProvider
metadata:
  name: payments-chart-release
  namespace: team-payments
  labels:
    delivery-mode: oci-time-based
spec:
  schedule:
    - cron: "0 22 * * 2,4"
      timeZone: "Asia/Ho_Chi_Minh"
      window: 4h
  type: OCITag
  url: oci://ghcr.io/your-org/payments-chart
  secretRef:
    name: oci-auth
  filter:
    semver: ">=1.0.0"
    limit: 1`,
      },
      {
        filename: "templates/time-delivery/resourceset-pinned.yaml",
        code: `apiVersion: fluxcd.controlplane.io/v1
kind: ResourceSet
metadata:
  name: payments-app
  namespace: team-payments
spec:
  inputsFrom:
    - kind: ResourceSetInputProvider
      selector:
        matchLabels:
          app.kubernetes.io/name: payments-app
  resources:
    - apiVersion: source.toolkit.fluxcd.io/v1
      kind: GitRepository
      metadata:
        name: payments-app
        namespace: "<< inputs.provider.namespace >>"
      spec:
        interval: 12h
        url: https://github.com/your-org/payments-app
        ref:
          commit: "<< inputs.sha >>"
        secretRef:
          name: gh-app-auth
        sparseCheckout:
          - deploy
    - apiVersion: kustomize.toolkit.fluxcd.io/v1
      kind: Kustomization
      metadata:
        name: payments-app
        namespace: "<< inputs.provider.namespace >>"
      spec:
        interval: 30m
        retryInterval: 5m
        serviceAccountName: flux-payments
        prune: true
        wait: true
        timeout: 5m
        sourceRef:
          kind: GitRepository
          name: payments-app
        path: deploy/<< inputs.env >>
        commonMetadata:
          annotations:
            deployment.company.com/sha: "<< inputs.sha >>"
            deployment.company.com/branch: "<< inputs.branch >>"
            deployment.company.com/deployed-at: "<< inputs.provider.lastUpdated >>"`,
      },
    ],
  },
];
