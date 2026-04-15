# DevOps Lab — EKS / NLB + PostgreSQL (học tập)

Hub tương tác theo path: **AWS**, **GCP**, **GitOps**, **PostgreSQL**. Ba trang portfolio wiki (**GCP**, **Flux + Kyverno**, **GitOps EKS**) là **React/Next first-class**: component + CSS scoped (`src/components/wiki/`, `src/styles/wiki/`), font `next/font`, diagram SVG + `wiki-flow-animations.css` (có `prefers-reduced-motion`). Nguồn bài viết gốc vẫn tham chiếu repo `duynhlab/wiki` khi cần đối chiếu hoặc mở rộng nội dung.

## Hướng dẫn cài đặt & chạy local

### Yêu cầu
- **Node.js** 18+ (khuyến nghị 20+)
- **npm** hoặc **bun** hoặc **yarn**

### Bước 1: Cài đặt dependencies

```bash
npm install
# HOẶC
bun install
# HOẶC
yarn install
```

### Bước 2: Chạy dev server

```bash
npm run dev
# HOẶC
bun run dev
# HOẶC
yarn dev
```

### Bước 3: Mở trình duyệt

Truy cập: **http://localhost:3000** (Hub)

### Build production (tùy chọn)

```bash
npm run build
npm run start
```

## Routes chính

| Path | Nội dung |
|------|----------|
| `/` | Hub — bốn track (AWS, GCP, GitOps, PostgreSQL) |
| `/aws` | Index AWS — [`AWS_HUB_LINKS`](src/config/awsHubLinks.ts): guide EKS, OIDC, GitOps EKS, diagram |
| `/gcp` | Index GCP — link tới `/gcp/gitops-networking` |
| `/gcp/gitops-networking` | Portfolio GCP — React (`GcpWikiPage`, `src/content/gcpPortfolio.ts`) |
| `/gitops` | Index GitOps — link tới `/gitops/flux-kyverno` |
| `/gitops/flux-kyverno` | Flux + Kyverno — React (`FluxWikiPage`, `src/content/fluxKyvernoWiki.ts`) |
| `/aws/gitops-eks` | GitOps EKS portfolio — React (`AwsGitopsWikiPage`, `src/content/awsGitopsEksWiki.ts`) |
| `/aws/github-actions-oidc` | GitHub Actions → AWS qua OIDC (bảng so sánh, glossary, SVG, stepper, checklist) |
| `/aws/eks-nlb` | Guide EKS + NLB (use case, YAML, diagram React) |
| `/aws/traffic-flow` | Diagram NLB IP vs instance |
| `/aws/3az-cost` | 3-AZ + cost |
| `/aws/inter-az` | Các scenario inter-AZ |
| `/aws/coredns-route53` | CoreDNS vs Route53 affinity |
| `/postgresql` | Index PostgreSQL |
| `/postgresql/flows` | Diagram luồng (INSERT/UPDATE/DELETE/MVCC) |
| `/postgresql/architecture` | Kiến trúc nội bộ (layers, tooltip, tab) |

## Cấu trúc project (rút gọn)

```
src/app/
  layout.tsx           # SiteHeader + globals
  page.tsx             # Hub
  aws/...
  gcp/...
  gitops/...
  postgresql/...
src/content/           # Dữ liệu wiki (gcpPortfolio, fluxKyvernoWiki, awsGitopsEksWiki)
src/config/
  awsBreadcrumbs.ts
  wikiBreadcrumbs.ts
  awsHubLinks.ts
  eksNlbReferenceDiagrams.ts
  githubOidcContent.ts
src/components/
  layout/SiteHeader.tsx
  layout/LearnHubLinkList.tsx
  wiki/gcp/ wiki/flux/ wiki/aws-gitops/   # Portfolio wiki (first-class)
  aws/eks-nlb/diagrams/
  aws/github-actions-oidc/
  postgresql/
src/styles/
  wiki/gcp-portfolio.css wiki/flux-wiki.css wiki/aws-gitops-wiki.css wiki/wiki-flow-animations.css
  diagram-tokens.css
  diagram-fragments.css
  pgsql-flows.css
  pgsql-architecture.css
```

## Nội dung EKS (trong `/aws/eks-nlb`)

- **Use Case 1**: External Ingress via NLB
- **Use Case 2**: CoreDNS + Topology-Aware Routing
- **Use Case 3**: gRPC / TCP — IP mode
- **Use Case 4**: Topology Spread Constraints

Mỗi use-case: diagram Before/After, YAML copy, giải thích tiếng Việt. Điều hướng tới các trang diagram đầy đủ từ hub [`/aws`](src/app/aws/page.tsx) (dữ liệu [`AWS_HUB_LINKS`](src/config/awsHubLinks.ts) gồm EKS + OIDC + diagram, component [`LearnHubLinkList.tsx`](src/components/layout/LearnHubLinkList.tsx)); mỗi diagram là route phẳng `/aws/<slug>` (file `src/app/aws/<slug>/page.tsx`). Breadcrumb trên các trang diagram: Hub → AWS → nhãn trang (`breadcrumbAwsStandaloneDiagram` trong [`awsBreadcrumbs.ts`](src/config/awsBreadcrumbs.ts)). URL cũ `/aws/eks-nlb/diagrams/*` redirect 308 về `/aws/<slug>` qua [`next.config.ts`](next.config.ts).

**GitHub Actions OIDC** — nội dung port từ HTML gốc: [`GithubActionsOidcContent.tsx`](src/components/aws/github-actions-oidc/GithubActionsOidcContent.tsx) + [`githubOidcContent.ts`](src/config/githubOidcContent.ts); breadcrumb Hub → AWS → GitHub Actions OIDC (`breadcrumbHubAwsGithubOidc`).

## Verify (build + lint + đối chiếu nguồn)

### Lệnh

```bash
npm run build
npm run lint
npm run start -- -p 3105   # hoặc port trống bất kỳ
```

Smoke HTTP (sau `start`): `GET /`, `/aws`, `/gcp`, `/gitops`, `/gcp/gitops-networking`, `/gitops/flux-kyverno`, `/aws/gitops-eks`, `/aws/github-actions-oidc`, `/postgresql`, `/postgresql/flows`, `/postgresql/architecture`, `/aws/traffic-flow` — kỳ vọng **200**. (Nếu port `3000` đang bị app khác giữ, dùng port khác hoặc dừng process cũ.)

Cấu hình chung: menu top (`SiteHeader`) và nội dung Hub lấy từ [`src/config/site.ts`](src/config/site.ts) — `siteHeaderNav`, `hubTracks`, `awsEksNlbGuideHref`. Màu accent track trên card Hub: `--track-aws`, `--track-gcp`, `--track-gitops`, `--track-pg`, `--surface-elevated` trong [`src/styles/theme.css`](src/styles/theme.css).

### Đối chiếu `~/Documents/postgresql` (6 file gốc)

| File trong `~/Documents/postgresql` | Route trong app |
|-------------------------------------|-----------------|
| `postgresql_diagram.html` | `/postgresql/flows` |
| `postgresql_internal_architecture.html` | `/postgresql/architecture` |
| `eks_nlb_traffic_flow_diagram.html` | `/aws/traffic-flow` |
| `eks_nlb_3az_topdown_cost.html` | `/aws/3az-cost` |
| `nlb_inter_az_cost_diagram.html` | `/aws/inter-az` |
| `coredns_vs_route53_affinity.html` | `/aws/coredns-route53` |

Checklist hành vi (mở song song `file://` HTML và cùng route trên app): tab diagram flows (5 tab); architecture — mobile menu, layer, tab INSERT/UPDATE/DELETE, tooltip, scroll spy; EKS diagrams — toggle IP/instance hoặc scenario tương ứng.

### Web Interface Guidelines (Vercel) — audit nhanh

Đối chiếu [command.md](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md): focus-visible trên link/nav (`SiteHeader.tsx`, `DocsBreadcrumb.tsx`); một landmark `main` (`layout.tsx`); skip link tới `#main-content` (`layout.tsx`); `color-scheme: dark` (`src/styles/theme.css`). Heading: một `h1` mỗi trang qua `LearnPageHeader` / Hub.
