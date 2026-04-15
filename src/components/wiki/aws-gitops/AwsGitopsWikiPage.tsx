import Link from "next/link";
import { LearnPageHeader } from "@/components/layout/LearnPageHeader";
import type { BreadcrumbSegment } from "@/components/layout/DocsBreadcrumb";
import { wikiFontClassAwsGitops } from "@/lib/wikiFonts";
import {
  awsGitopsArchitectureFeatures,
  awsGitopsClusterProd,
  awsGitopsHeroPills,
  awsGitopsHeroStats,
  awsGitopsOverviewAlert,
  awsGitopsOverviewLead,
  awsGitopsTechCards,
} from "@/content/awsGitopsEksWiki";
import {
  awsGitopsNavItems,
  awsGitopsFlowSteps,
  awsGitopsFluxBootstrapOldBullets,
  awsGitopsFluxOperatorBullets,
  awsGitopsProdGateNote,
  awsIacEksConsumeSnippet,
  awsIacLabelsTfSnippet,
  awsIacTerraformModules,
  awsInterviewQ1IgwBullets,
  awsInterviewQ1NatBullets,
  awsInterviewQ1Tip,
  awsInterviewQ2OneLiner,
  awsInterviewQuickRefRows,
  awsLandingZoneMultiGood,
  awsLandingZoneSingleBad,
  awsOidcDeepDivePath,
  awsOidcFedBullets,
  awsOidcLegacyBullets,
  awsScalingHpaSampleRows,
  awsScalingLayers,
  awsScalingLead,
  awsScalingVersionRows,
  awsSecurityComplianceIntro,
  awsSecurityGroupRows,
  awsTechStackCards,
  awsVpcEndpointsIntro,
  awsVpcEndpointsKarpenterAlert,
} from "@/content/awsGitopsExtended";
import {
  awsGrafanaCloudBullets,
  awsGrafanaCloudVsSelfRows,
  awsGrafanaHelmSnippet,
  awsGrafanaLokiIrsaNote,
  awsGrafanaMigrationSteps,
  awsGrafanaSelfHostedBullets,
  awsGrafanaWikiDiagramNote,
  awsInterviewQ3RdsSteps,
  awsInterviewQ3RmqSteps,
  awsInterviewQ3TerraformSnippet,
  awsInterviewQ4AttackRows,
  awsInterviewQ4DefenseLayers,
  awsInterviewQ4FlowLead,
  awsIrsaVsPodIdentityRows,
  awsKyvernoActivePolicies,
  awsKyvernoAuditRows,
  awsKyvernoCoreProblem,
  awsKyvernoExamplePolicyYaml,
  awsKyvernoGkRows,
  awsKyvernoHowIntro,
  awsKyvernoPolicyCards,
  awsKyvernoProjectWhy,
  awsKyvernoWhatBody,
  awsPodIdentityDiagramNote,
  awsPodIdentityIntro,
  awsPodIdentityMigrationIrsa,
  awsPodIdentityMigrationPodId,
  awsPodIdentityRuleOfThumb,
  awsPodIdentityTerraformIrsaSnippet,
  awsPodIdentityTerraformPodIdSnippet,
  awsPodIdentityTimeline,
  awsRepoCards,
  awsVectorCompareRows,
  awsVectorIntro,
  awsVectorWikiDiagramNote,
  awsVictoriaInsight,
  awsVictoriaManualPain,
  awsVictoriaOperatorWin,
  awsVictoriaResourceSetBlurb,
  awsVictoriaVmclusterSnippet,
  awsVictoriaWikiDiagramNote,
} from "@/content/awsGitopsDeepWiki";
import { AwsInterviewNatIgwSvg } from "@/components/wiki/aws-gitops/AwsInterviewNatIgwSvg";
import { AwsInterviewQ3LogsSvg } from "@/components/wiki/aws-gitops/AwsInterviewQ3LogsSvg";
import { AwsInterviewQ4PrivateK8sSvg } from "@/components/wiki/aws-gitops/AwsInterviewQ4PrivateK8sSvg";
import { AwsInterviewQ2PrivateLinkTgwSvg } from "@/components/wiki/aws-gitops/AwsInterviewQ2PrivateLinkTgwSvg";
import { AwsLandingZoneBlastSvg } from "@/components/wiki/aws-gitops/AwsLandingZoneBlastSvg";
import { AwsOuHierarchySvg } from "@/components/wiki/aws-gitops/AwsOuHierarchySvg";
import { AwsProdVpcThreeAzSvg } from "@/components/wiki/aws-gitops/AwsProdVpcThreeAzSvg";
import { AwsVpcEndpointsDetailSvg } from "@/components/wiki/aws-gitops/AwsVpcEndpointsDetailSvg";
import { WikiCodeBlock } from "@/components/wiki/WikiCodeBlock";

import "@/styles/wiki/aws-gitops-wiki.css";
import "@/styles/wiki/wiki-code-block.css";

function pillTone(t: (typeof awsGitopsHeroPills)[0]["tone"]) {
  return `pill pill-${t}`;
}

export function AwsGitopsWikiPage({
  title,
  description,
  breadcrumb,
}: {
  title: string;
  description?: string;
  breadcrumb: BreadcrumbSegment[];
}) {
  return (
    <div className={`pb-12 ${wikiFontClassAwsGitops}`}>
      <LearnPageHeader title={title} description={description} breadcrumb={breadcrumb} />
      <div className="wiki-aws-gitops">
        <div className="wiki-aws-gitops__grid-bg" aria-hidden />

        <section className="hero">
          <div className="hero-inner">
            <div className="hero-badge">
              <span className="hero-badge-dot" aria-hidden />
              Live Production Environment — AWS EKS
            </div>
            <h1>
              Enterprise GitOps
              <br />
              on <span className="accent">AWS EKS</span>
            </h1>
            <p className="hero-sub">
              Production-Grade Multi-Cluster Kubernetes with Advanced Auto-Scaling, GitOps Automation &amp; Enterprise Observability
            </p>
            <div className="tech-pills">
              {awsGitopsHeroPills.map((p) => (
                <span key={p.label} className={pillTone(p.tone)}>
                  {p.label}
                </span>
              ))}
            </div>
            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "1.5rem" }}>
              Built by <span style={{ color: "var(--accent-blue)", fontWeight: 600 }}>Duy</span> · gitops.duyne.me
            </p>
            <div className="stats-bar">
              {awsGitopsHeroStats.map((s) => (
                <div key={s.label} className="stat-item">
                  <span className="stat-value">{s.value}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="wiki-aws-gitops__main">
          <nav className="wiki-aws-gitops__subnav" aria-label="Mục lục AWS GitOps">
            {awsGitopsNavItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="section-header" id="overview">
            <h2>📋 Project Overview</h2>
            <div className="section-line" />
          </div>

          <div className="card">
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.7, margin: 0 }}>{awsGitopsOverviewLead}</p>
          </div>

          <div className="alert alert-green">
            <span aria-hidden>✅</span>
            <span>
              <b>Live Production Environment:</b> {awsGitopsOverviewAlert}
            </span>
          </div>

          <div className="grid-3" style={{ marginTop: "1.25rem" }}>
            {awsGitopsTechCards.map((c) => (
              <div key={c.title} className="card">
                <div className="card-title">
                  <span className="icon" aria-hidden>
                    {c.icon}
                  </span>
                  {c.title}
                </div>
                <p>{c.body}</p>
              </div>
            ))}
          </div>

          <div className="section-header" id="architecture">
            <h2>🏗️ Architecture</h2>
            <div className="section-line" />
          </div>

          <div className="grid-2">
            <div className={`cluster-card cluster-${awsGitopsClusterProd.title.includes("PROD") ? "prod" : "dev"}`}>
              <div className="cluster-header">
                <span>{awsGitopsClusterProd.title}</span>
                <span>{awsGitopsClusterProd.badge}</span>
              </div>
              <div className="cluster-body">
                <ul className="tech-list">
                  {awsGitopsClusterProd.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="card" style={{ marginTop: "1rem" }}>
            <div className="card-title">🎯 Key Architectural Decisions</div>
            <div className="feature-grid">
              {awsGitopsArchitectureFeatures.map((f) => {
                const [head, ...rest] = f.split(": ");
                const tail = rest.join(": ");
                return (
                  <div key={f} className="feature-item">
                    <span className="check">✓</span>
                    <span>
                      <b>{head}:</b> {tail}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="section-header" id="networking">
            <h2>🌐 VPC &amp; Networking Architecture</h2>
            <div className="section-line" />
          </div>

          <div className="card">
            <div className="card-title" style={{ marginBottom: "1rem" }}>
              🗺️ PROD VPC — Full topology 3-AZ (us-east-2)
            </div>
            <div className="wiki-aws-gitops__diagram-wrap" style={{ padding: "1rem" }}>
              <AwsProdVpcThreeAzSvg />
            </div>
            <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "1rem", marginBottom: 0 }}>
              Internet → IGW → public subnets (ALB, NAT) → private worker subnets; VPC interface endpoints cho AWS APIs khi cluster private.
            </p>
          </div>

          <div className="card" style={{ marginTop: "1rem" }}>
            <div className="card-title" style={{ marginBottom: "1rem" }}>
              🔌 9 Interface Endpoints + 1 Gateway — Tại sao cần từng cái?
            </div>
            <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "0.75rem" }}>{awsVpcEndpointsIntro}</p>
            <div className="wiki-aws-gitops__diagram-wrap" style={{ padding: "1rem" }}>
              <AwsVpcEndpointsDetailSvg />
            </div>
            <div className="alert alert-orange" style={{ marginTop: "0.75rem" }}>
              <span aria-hidden>⚠️</span>
              <span>
                <b>Karpenter + Private VPC:</b> {awsVpcEndpointsKarpenterAlert}
              </span>
            </div>
          </div>

          <div className="card" style={{ marginTop: "1rem" }}>
            <div className="card-title">🔒 Security Groups — Least Privilege Design</div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Security Group</th>
                    <th>Inbound</th>
                    <th>Outbound</th>
                    <th>Attached to</th>
                  </tr>
                </thead>
                <tbody>
                  {awsSecurityGroupRows.map((r) => (
                    <tr key={r.name}>
                      <td>
                        <b style={{ color: r.nameColor }}>{r.name}</b>
                      </td>
                      <td style={{ whiteSpace: "pre-line" }}>{r.inbound}</td>
                      <td>{r.outbound}</td>
                      <td>{r.attached}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="section-header" id="interview">
            <h2>🎯 Interview Deep Dive — Networking &amp; Design</h2>
            <div className="section-line" />
          </div>

          <div className="card" style={{ marginBottom: "1rem", borderLeft: "3px solid var(--accent-green)" }}>
            <div className="card-title" style={{ color: "var(--accent-green)" }}>
              ❓ Q1 — Phân biệt NAT Gateway vs Internet Gateway
            </div>
            <div className="grid-2" style={{ gap: "1rem", marginBottom: "0.75rem" }}>
              <div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "var(--accent-blue)",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    marginBottom: "0.5rem",
                  }}
                >
                  Internet Gateway (IGW)
                </div>
                <ul className="tech-list">
                  {awsInterviewQ1IgwBullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "var(--accent-orange)",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    marginBottom: "0.5rem",
                  }}
                >
                  NAT Gateway
                </div>
                <ul className="tech-list">
                  {awsInterviewQ1NatBullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="wiki-aws-gitops__diagram-wrap" style={{ padding: "0.75rem 1rem" }}>
              <AwsInterviewNatIgwSvg />
            </div>
            <div className="alert alert-green" style={{ fontSize: "0.8rem" }}>
              <span aria-hidden>💡</span>
              <span>
                <b>Hay bị hỏi thêm:</b> {awsInterviewQ1Tip}
              </span>
            </div>
          </div>

          <div className="card" style={{ marginBottom: "1rem", borderLeft: "3px solid var(--accent-purple)" }}>
            <div className="card-title" style={{ color: "var(--accent-purple)" }}>
              ❓ Q2 — PrivateLink vs Transit Gateway — khi nào dùng cái nào?
            </div>
            <div className="wiki-aws-gitops__diagram-wrap" style={{ padding: "0.5rem 0" }}>
              <AwsInterviewQ2PrivateLinkTgwSvg />
            </div>
            <div className="alert" style={{ fontSize: "0.8rem", borderColor: "rgba(139,92,246,0.2)", background: "rgba(139,92,246,0.04)" }}>
              <span aria-hidden>💡</span>
              <span>
                <b>Câu trả lời 1 dòng:</b> {awsInterviewQ2OneLiner}
              </span>
            </div>
          </div>

          <div className="card" style={{ marginBottom: "1rem", borderLeft: "3px solid var(--accent-orange)" }}>
            <div className="card-title" style={{ color: "var(--accent-orange)" }}>
              ❓ Q3 — Ship logs từ RDS &amp; RabbitMQ về Elasticsearch
            </div>
            <div className="grid-2" style={{ gap: "1rem", marginBottom: "0.75rem" }}>
              <div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "var(--accent-orange)",
                    marginBottom: "0.5rem",
                  }}
                >
                  RDS PostgreSQL → Elasticsearch
                </div>
                <ul className="tech-list">
                  {awsInterviewQ3RdsSteps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <div
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "var(--accent-blue)",
                    marginBottom: "0.5rem",
                    marginTop: "0.75rem",
                  }}
                >
                  RabbitMQ → Elasticsearch
                </div>
                <ul className="tech-list">
                  {awsInterviewQ3RmqSteps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <WikiCodeBlock filename="terraform / filebeat">{awsInterviewQ3TerraformSnippet}</WikiCodeBlock>
              </div>
            </div>
            <div className="wiki-aws-gitops__diagram-wrap" style={{ padding: "0.5rem 0" }}>
              <AwsInterviewQ3LogsSvg />
            </div>
          </div>

          <div className="card" style={{ marginBottom: "1rem", borderLeft: "3px solid var(--accent-blue)" }}>
            <div className="card-title" style={{ color: "var(--accent-blue)" }}>
              ❓ Q4 — Từ Internet vào private service trong K8s + xử lý tấn công
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", lineHeight: 1.65, marginBottom: "0.75rem" }}>
              {awsInterviewQ4FlowLead}
            </p>
            <div className="wiki-aws-gitops__diagram-wrap" style={{ padding: "0.5rem 0" }}>
              <AwsInterviewQ4PrivateK8sSvg />
            </div>
            <div
              style={{
                fontSize: "0.78rem",
                fontWeight: 700,
                color: "var(--accent-red)",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                marginBottom: "0.5rem",
                marginTop: "0.75rem",
              }}
            >
              Hay bị hỏi: tấn công kiểu gì? Xử lý thế nào?
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Kiểu tấn công</th>
                    <th>Layer</th>
                    <th>Giải pháp</th>
                    <th>Detect</th>
                  </tr>
                </thead>
                <tbody>
                  {awsInterviewQ4AttackRows.map((r) => (
                    <tr key={r.attack}>
                      <td>
                        <b>{r.attack}</b>
                      </td>
                      <td>{r.layer}</td>
                      <td>{r.mitigation}</td>
                      <td>{r.detect}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div
              className="alert"
              style={{
                marginTop: "0.75rem",
                fontSize: "0.8rem",
                borderColor: "rgba(59,130,246,0.25)",
                background: "rgba(59,130,246,0.06)",
              }}
            >
              <span aria-hidden>💡</span>
              <span>
                <b>Trả lời ngắn:</b> {awsInterviewQ4DefenseLayers}
              </span>
            </div>
          </div>

          <div className="card" style={{ marginBottom: "1rem" }}>
            <div className="card-title">📋 Quick Reference — &quot;Khi nào dùng gì&quot;</div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Scenario</th>
                    <th>Dùng gì</th>
                    <th>Tránh</th>
                  </tr>
                </thead>
                <tbody>
                  {awsInterviewQuickRefRows.map((r) => (
                    <tr key={r.scenario}>
                      <td>{r.scenario}</td>
                      <td>
                        <b>{r.use}</b>
                      </td>
                      <td>{r.avoid}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="section-header" id="landingzone">
            <h2>🏛️ AWS Landing Zone &amp; Multi-Account Architecture</h2>
            <div className="section-line" />
          </div>

          <div className="card" style={{ borderColor: "rgba(0,212,255,0.15)", background: "rgba(0,212,255,0.02)" }}>
            <div className="card-title" style={{ color: "var(--accent-cyan)" }}>
              Tại sao cần Multi-Account? — Single Account không scale được
            </div>
            <div className="grid-2" style={{ gap: "0.75rem", marginTop: "0.75rem" }}>
              <div className="note-box" style={{ borderColor: "rgba(239,68,68,0.2)", background: "rgba(239,68,68,0.03)" }}>
                <div className="note-box-title" style={{ color: "var(--accent-red)" }}>
                  ❌ Single Account (như project hiện tại)
                </div>
                <ul className="lz-list">
                  {awsLandingZoneSingleBad.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div className="note-box" style={{ borderColor: "rgba(0,255,136,0.2)", background: "rgba(0,255,136,0.02)" }}>
                <div className="note-box-title" style={{ color: "var(--accent-green)" }}>✅ Multi-Account giải quyết được</div>
                <ul className="lz-list">
                  {awsLandingZoneMultiGood.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="card" style={{ marginTop: "1rem", padding: "1.5rem" }}>
            <div className="card-title" style={{ marginBottom: "1rem" }}>
              Diagram — Single Account vs Multi-Account Blast Radius
            </div>
            <AwsLandingZoneBlastSvg />
          </div>

          <div className="card" style={{ marginTop: "1rem", padding: "1.5rem" }}>
            <div className="card-title" style={{ marginBottom: "1rem" }}>
              Diagram — OU Hierarchy &amp; Core Accounts (AWS Control Tower)
            </div>
            <AwsOuHierarchySvg />
          </div>

          <div className="section-header" id="gitops">
            <h2>🔄 GitOps Workflow</h2>
            <div className="section-line" />
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "0.35rem",
              marginBottom: "1rem",
              fontSize: "0.78rem",
            }}
          >
            {awsGitopsFlowSteps.map((s, i) => (
              <div key={s.label} style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                {i > 0 ? <span style={{ color: "var(--text-muted)" }}>→</span> : null}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    padding: "0.45rem 0.65rem",
                    borderRadius: 8,
                    border: "1px solid var(--border)",
                    background: "rgba(255,255,255,0.02)",
                  }}
                >
                  <span aria-hidden>{s.icon}</span>
                  <span style={{ color: "var(--text-secondary)" }}>{s.label}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="alert alert-orange" style={{ marginBottom: "1rem" }}>
            <span aria-hidden>⚠️</span>
            <span>
              <b>PROD gate:</b> {awsGitopsProdGateNote}
            </span>
          </div>

          <div className="card" style={{ borderColor: "rgba(0,255,136,0.2)", background: "rgba(0,255,136,0.02)" }}>
            <div className="card-title" style={{ color: "var(--accent-green)" }}>
              Flux Operator — GitOps on Autopilot
            </div>
            <div className="grid-2" style={{ gap: "0.75rem", marginTop: "0.5rem" }}>
              <div style={{ padding: "0.75rem", borderRadius: 8, border: "1px solid var(--border)" }}>
                <div style={{ fontSize: "0.7rem", fontWeight: 700, color: "var(--accent-red)", marginBottom: "0.5rem" }}>
                  Bootstrap CLI (cũ)
                </div>
                <ul className="tech-list">
                  {awsGitopsFluxBootstrapOldBullets.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div
                style={{
                  padding: "0.75rem",
                  borderRadius: 8,
                  border: "1px solid rgba(0,255,136,0.2)",
                  background: "rgba(0,255,136,0.03)",
                }}
              >
                <div style={{ fontSize: "0.7rem", fontWeight: 700, color: "var(--accent-green)", marginBottom: "0.5rem" }}>
                  FluxInstance / Operator
                </div>
                <ul className="tech-list">
                  {awsGitopsFluxOperatorBullets.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="section-header" id="oidc" style={{ marginTop: "1.5rem" }}>
            <h2>🔐 GitHub Actions ↔ AWS OIDC</h2>
            <div className="section-line" />
          </div>

          <div className="grid-2" style={{ gap: "0.75rem", marginBottom: "0.75rem" }}>
            <div style={{ padding: "1rem", borderRadius: 8, border: "1px solid rgba(239,68,68,0.2)", background: "rgba(239,68,68,0.04)" }}>
              <div style={{ fontSize: "0.7rem", fontWeight: 700, color: "#f87171", marginBottom: "0.5rem" }}>Static keys</div>
              <ul className="tech-list">
                {awsOidcLegacyBullets.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div style={{ padding: "1rem", borderRadius: 8, border: "1px solid rgba(0,255,136,0.2)", background: "rgba(0,255,136,0.03)" }}>
              <div style={{ fontSize: "0.7rem", fontWeight: 700, color: "var(--accent-green)", marginBottom: "0.5rem" }}>
                OIDC federation
              </div>
              <ul className="tech-list">
                {awsOidcFedBullets.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
          <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: 0 }}>
            Chi tiết trust policy, workflow YAML và sơ đồ đầy đủ:{" "}
            <Link href={awsOidcDeepDivePath} style={{ color: "var(--accent-cyan)", fontWeight: 600 }}>
              GitHub Actions OIDC → AWS
            </Link>
            .
          </p>

          <div className="section-header" id="scaling" style={{ marginTop: "1.5rem" }}>
            <h2>⚡ Advanced Auto-Scaling</h2>
            <div className="section-line" />
          </div>

          <div className="card">
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.7, margin: 0 }}>{awsScalingLead}</p>
          </div>

          <div style={{ marginTop: "1rem", display: "flex", flexDirection: "column", gap: "0.65rem" }}>
            {awsScalingLayers.map((L) => (
              <div
                key={L.name}
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "0.75rem",
                  padding: "0.75rem 1rem",
                  borderRadius: 8,
                  border: "1px solid var(--border)",
                  background: "rgba(255,255,255,0.02)",
                }}
              >
                <div style={{ display: "flex", gap: "0.65rem", alignItems: "flex-start" }}>
                  <span style={{ fontSize: "1.35rem" }} aria-hidden>
                    {L.emoji}
                  </span>
                  <div>
                    <div style={{ fontWeight: 700, color: "var(--accent-orange)" }}>{L.name}</div>
                    <div style={{ fontSize: "0.82rem", color: "var(--text-secondary)", marginTop: "0.2rem" }}>{L.desc}</div>
                  </div>
                </div>
                <span
                  style={{
                    fontSize: "0.72rem",
                    padding: "0.25rem 0.5rem",
                    borderRadius: 6,
                    background: "rgba(245,158,11,0.1)",
                    color: "var(--accent-orange)",
                    border: "1px solid rgba(245,158,11,0.2)",
                  }}
                >
                  {L.badge}
                </span>
              </div>
            ))}
          </div>

          <div className="card" style={{ marginTop: "1rem" }}>
            <div className="card-title">📋 Component version notes</div>
            <div className="table-wrap" style={{ marginTop: "0.5rem" }}>
              <table>
                <thead>
                  <tr>
                    <th>Component</th>
                    <th>Old</th>
                    <th>New</th>
                    <th>Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {awsScalingVersionRows.map((r) => (
                    <tr key={r.component}>
                      <td>
                        <b>{r.component}</b>
                      </td>
                      <td>{r.oldV}</td>
                      <td>{r.newV}</td>
                      <td>{r.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card" style={{ marginTop: "1rem" }}>
            <div className="card-title">📊 Sample HPA status (PROD)</div>
            <div className="table-wrap" style={{ marginTop: "0.5rem" }}>
              <table>
                <thead>
                  <tr>
                    <th>Application</th>
                    <th>Replicas</th>
                    <th>Min/Max</th>
                    <th>CPU</th>
                    <th>Memory</th>
                  </tr>
                </thead>
                <tbody>
                  {awsScalingHpaSampleRows.map((r) => (
                    <tr key={r.app}>
                      <td>
                        <b>{r.app}</b>
                      </td>
                      <td>{r.replicas}</td>
                      <td>{r.minMax}</td>
                      <td>{r.cpu}</td>
                      <td>{r.mem}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="section-header" id="security" style={{ marginTop: "1.5rem" }}>
            <h2>🔒 Security &amp; Compliance</h2>
            <div className="section-line" />
          </div>

          <div className="card">
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.7, margin: 0 }}>{awsSecurityComplianceIntro}</p>
          </div>

          <div className="section-header" id="stack">
            <h2>🛠️ Technology Stack</h2>
            <div className="section-line" />
          </div>

          <div className="tech-stack-grid">
            {awsTechStackCards.map((tc) => (
              <div key={tc.title} className="tech-card">
                <div className="tech-card-title">{tc.title}</div>
                <ul className="tech-list">
                  {tc.items.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="section-header" id="iac">
            <h2>🏗️ Infrastructure as Code</h2>
            <div className="section-line" />
          </div>

          <div className="table-wrap card" style={{ padding: "1.25rem", border: "1px solid var(--border)" }}>
            <table>
              <thead>
                <tr>
                  <th>Terraform Module</th>
                  <th>What It Creates</th>
                </tr>
              </thead>
              <tbody>
                {awsIacTerraformModules.map((row) => (
                  <tr key={row.module}>
                    <td>
                      <b>{row.module}</b>
                    </td>
                    <td>{row.creates}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card" style={{ marginTop: "1rem", borderLeft: "3px solid var(--accent-yellow)" }}>
            <div className="card-title" style={{ color: "var(--accent-yellow)" }}>
              🏷️ AWS Resource Tagging Convention — Cost Allocation &amp; Module Attribution
            </div>
            <p style={{ fontSize: "0.83rem", color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: "0.75rem" }}>
              Mọi Terraform module follow pattern tagging nhất quán: tag derive từ <code>basename(abspath(path.module))</code> — Cost breakdown
              theo team/product; <code>terraform-module</code> tự cập nhật khi rename folder.
            </p>
            <WikiCodeBlock filename="modules/_common/labels.tf">{awsIacLabelsTfSnippet}</WikiCodeBlock>
            <WikiCodeBlock filename="modules/eks/main.tf (pattern)">{awsIacEksConsumeSnippet}</WikiCodeBlock>
          </div>

          <div className="section-header" id="podidentity" style={{ marginTop: "1.75rem" }}>
            <h2>🔑 IRSA vs EKS Pod Identity</h2>
            <div className="section-line" />
          </div>

          <div className="card" style={{ borderColor: "rgba(245,158,11,0.2)", background: "rgba(245,158,11,0.02)" }}>
            <div className="card-title" style={{ color: "var(--accent-orange)" }}>
              Vấn đề cốt lõi — tại sao Pod cần IAM?
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.65, margin: 0 }}>{awsPodIdentityIntro}</p>
            <div className="alert alert-orange" style={{ marginTop: "0.75rem", fontSize: "0.82rem" }}>
              <span aria-hidden>📅</span>
              <span>
                <b>Timeline:</b> {awsPodIdentityTimeline}
              </span>
            </div>
            <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "0.75rem", marginBottom: 0 }}>{awsPodIdentityDiagramNote}</p>
          </div>

          <div className="card" style={{ marginTop: "1rem" }}>
            <div className="card-title">⚔️ IRSA vs Pod Identity — Decision Table</div>
            <div className="table-wrap" style={{ marginTop: "0.5rem" }}>
              <table>
                <thead>
                  <tr>
                    <th>Tiêu chí</th>
                    <th>IRSA</th>
                    <th>Pod Identity</th>
                  </tr>
                </thead>
                <tbody>
                  {awsIrsaVsPodIdentityRows.map((row) => (
                    <tr key={row.crit}>
                      <td>
                        <b>{row.crit}</b>
                      </td>
                      <td>{row.irsa}</td>
                      <td>{row.podId}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid-2" style={{ gap: "1rem", marginTop: "1rem" }}>
            <div className="card">
              <div className="card-title" style={{ color: "var(--accent-blue)", fontSize: "0.85rem" }}>
                Terraform — IRSA
              </div>
              <WikiCodeBlock filename="irsa.tf">{awsPodIdentityTerraformIrsaSnippet}</WikiCodeBlock>
            </div>
            <div className="card">
              <div className="card-title" style={{ color: "var(--accent-green)", fontSize: "0.85rem" }}>
                Terraform — Pod Identity
              </div>
              <WikiCodeBlock filename="pod-identity.tf">{awsPodIdentityTerraformPodIdSnippet}</WikiCodeBlock>
            </div>
          </div>

          <div className="card" style={{ marginTop: "1rem" }}>
            <div className="card-title">🛣️ Migration — project dùng cả hai</div>
            <div className="grid-2" style={{ gap: "1rem", marginTop: "0.5rem" }}>
              <div>
                <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--accent-blue)", marginBottom: "0.5rem" }}>IRSA — giữ cho</div>
                <ul className="tech-list">
                  {awsPodIdentityMigrationIrsa.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--accent-green)", marginBottom: "0.5rem" }}>Pod Identity</div>
                <ul className="tech-list">
                  {awsPodIdentityMigrationPodId.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="alert alert-green" style={{ marginTop: "0.75rem", fontSize: "0.82rem" }}>
              <span aria-hidden>💡</span>
              <span>
                <b>Rule of thumb:</b> {awsPodIdentityRuleOfThumb}
              </span>
            </div>
          </div>

          <div className="section-header" id="grafana" style={{ marginTop: "1.75rem" }}>
            <h2>📊 Grafana Cloud → Self-Hosted Operator</h2>
            <div className="section-line" />
          </div>

          <div className="card" style={{ borderColor: "rgba(245,158,11,0.2)", background: "rgba(245,158,11,0.02)" }}>
            <div className="card-title" style={{ color: "var(--accent-orange)" }}>
              Tại sao migrate từ Grafana Cloud?
            </div>
            <div className="grid-2" style={{ gap: "0.75rem", marginTop: "0.75rem" }}>
              <div className="note-box" style={{ borderColor: "rgba(245,158,11,0.2)", background: "rgba(245,158,11,0.03)" }}>
                <div className="note-box-title" style={{ color: "var(--accent-orange)" }}>
                  Grafana Cloud
                </div>
                <ul className="lz-list">
                  {awsGrafanaCloudBullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
              <div className="note-box" style={{ borderColor: "rgba(0,255,136,0.2)", background: "rgba(0,255,136,0.02)" }}>
                <div className="note-box-title" style={{ color: "var(--accent-green)" }}>Self-hosted + Operator</div>
                <ul className="lz-list">
                  {awsGrafanaSelfHostedBullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "0.75rem", marginBottom: 0 }}>{awsGrafanaWikiDiagramNote}</p>
          </div>

          <div className="card" style={{ marginTop: "1rem" }}>
            <div className="card-title">⚖️ Grafana Cloud vs Self-Hosted</div>
            <div className="table-wrap" style={{ marginTop: "0.5rem" }}>
              <table>
                <thead>
                  <tr>
                    <th />
                    <th>Cloud</th>
                    <th>Self-hosted</th>
                  </tr>
                </thead>
                <tbody>
                  {awsGrafanaCloudVsSelfRows.map((r) => (
                    <tr key={r.label}>
                      <td>
                        <b>{r.label}</b>
                      </td>
                      <td>{r.cloud}</td>
                      <td>{r.self}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card" style={{ marginTop: "1rem" }}>
            <div className="card-title">🗺️ Migration path (rút gọn)</div>
            <ul className="tech-list">
              {awsGrafanaMigrationSteps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <WikiCodeBlock filename="helm / CRD sketch">{awsGrafanaHelmSnippet}</WikiCodeBlock>
            <div className="alert alert-green" style={{ marginTop: "0.75rem", fontSize: "0.82rem" }}>
              <span aria-hidden>💡</span>
              <span>{awsGrafanaLokiIrsaNote}</span>
            </div>
          </div>

          <div className="section-header" id="vector" style={{ marginTop: "1.75rem" }}>
            <h2>🚀 Vector — Log pipeline</h2>
            <div className="section-line" />
          </div>

          <div className="card" style={{ borderLeft: "3px solid var(--accent-cyan)" }}>
            <div className="card-title" style={{ color: "var(--accent-cyan)" }}>
              Vector vs Alloy vs Fluent Bit vs Logstash
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", lineHeight: 1.65 }}>{awsVectorIntro}</p>
            <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginBottom: "0.75rem" }}>{awsVectorWikiDiagramNote}</p>
            <div className="table-wrap" style={{ overflowX: "auto" }}>
              <table style={{ fontSize: "0.76rem" }}>
                <thead>
                  <tr>
                    <th>Tiêu chí</th>
                    <th>Vector</th>
                    <th>Alloy</th>
                    <th>Fluent Bit</th>
                    <th>Logstash</th>
                  </tr>
                </thead>
                <tbody>
                  {awsVectorCompareRows.map((r) => (
                    <tr key={r.crit}>
                      <td>
                        <b>{r.crit}</b>
                      </td>
                      <td>{r.vector}</td>
                      <td>{r.alloy}</td>
                      <td>{r.fluent}</td>
                      <td>{r.logstash}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="section-header" id="victoria" style={{ marginTop: "1.75rem" }}>
            <h2>📈 VictoriaMetrics — Cluster → Operator</h2>
            <div className="section-line" />
          </div>

          <div className="card" style={{ borderColor: "rgba(6,182,212,0.2)", background: "rgba(6,182,212,0.02)" }}>
            <div className="card-title" style={{ color: "var(--accent-cyan)" }}>
              Tại sao migrate sang vm-operator?
            </div>
            <div className="grid-2" style={{ gap: "0.75rem", marginTop: "0.75rem" }}>
              <div className="note-box" style={{ borderColor: "rgba(239,68,68,0.2)", background: "rgba(239,68,68,0.03)" }}>
                <div className="note-box-title" style={{ color: "var(--accent-red)" }}>Trước — Helm manual</div>
                <ul className="lz-list">
                  {awsVictoriaManualPain.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div className="note-box" style={{ borderColor: "rgba(6,182,212,0.2)", background: "rgba(6,182,212,0.03)" }}>
                <div className="note-box-title" style={{ color: "var(--accent-cyan)" }}>Sau — Operator</div>
                <ul className="lz-list">
                  {awsVictoriaOperatorWin.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="alert alert-green" style={{ marginTop: "0.75rem", fontSize: "0.82rem" }}>
              <span aria-hidden>💡</span>
              <span>{awsVictoriaInsight}</span>
            </div>
            <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "0.75rem", marginBottom: 0 }}>{awsVictoriaWikiDiagramNote}</p>
          </div>

          <div className="card" style={{ marginTop: "1rem" }}>
            <div className="card-title">VMCluster CRD (rút gọn)</div>
            <WikiCodeBlock filename="monitoring/vmcluster.yaml">{awsVictoriaVmclusterSnippet}</WikiCodeBlock>
            <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "0.75rem" }}>{awsVictoriaResourceSetBlurb}</p>
          </div>

          <div className="section-header" id="kyverno" style={{ marginTop: "1.75rem" }}>
            <h2>🛡️ Kyverno — Admission control</h2>
            <div className="section-line" />
          </div>

          <div className="card" style={{ borderColor: "rgba(139,92,246,0.25)", background: "rgba(139,92,246,0.03)" }}>
            <div className="card-title" style={{ color: "var(--accent-purple)" }}>
              Kyverno là gì?
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.65 }}>{awsKyvernoWhatBody}</p>
            <div className="alert alert-orange" style={{ marginTop: "0.75rem", fontSize: "0.83rem" }}>
              <span aria-hidden>💡</span>
              <span>{awsKyvernoCoreProblem}</span>
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", marginTop: "0.75rem", marginBottom: 0 }}>{awsKyvernoHowIntro}</p>
          </div>

          <div className="card" style={{ marginTop: "1rem" }}>
            <div className="card-title">📋 Bốn loại policy</div>
            <div className="grid-2" style={{ gap: "0.75rem", marginTop: "0.75rem" }}>
              {awsKyvernoPolicyCards.map((c) => {
                const border =
                  c.accent === "green"
                    ? "rgba(0,255,136,0.15)"
                    : c.accent === "blue"
                      ? "rgba(59,130,246,0.15)"
                      : c.accent === "orange"
                        ? "rgba(245,158,11,0.15)"
                        : "rgba(6,182,212,0.15)";
                const titleColor =
                  c.accent === "green"
                    ? "var(--accent-green)"
                    : c.accent === "blue"
                      ? "var(--accent-blue)"
                      : c.accent === "orange"
                        ? "var(--accent-orange)"
                        : "var(--accent-cyan)";
                return (
                  <div
                    key={c.title}
                    style={{
                      background: "rgba(255,255,255,0.02)",
                      border: `1px solid ${border}`,
                      borderLeft: `3px solid ${titleColor}`,
                      borderRadius: 8,
                      padding: "1rem",
                    }}
                  >
                    <div style={{ fontFamily: "var(--font-wiki-mono), monospace", fontSize: "0.72rem", fontWeight: 700, color: titleColor, marginBottom: "0.4rem" }}>
                      {c.title}
                    </div>
                    <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", marginBottom: "0.5rem" }}>{c.summary}</p>
                    <ul className="tech-list" style={{ fontSize: "0.78rem" }}>
                      {c.when.map((w) => (
                        <li key={w}>{w}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card" style={{ marginTop: "1rem" }}>
            <div className="card-title">⚖️ Audit vs Enforce</div>
            <div className="table-wrap" style={{ marginTop: "0.5rem" }}>
              <table>
                <thead>
                  <tr>
                    <th />
                    <th>Audit</th>
                    <th>Enforce</th>
                  </tr>
                </thead>
                <tbody>
                  {awsKyvernoAuditRows.map((r) => (
                    <tr key={r.field}>
                      <td>
                        <b>{r.field}</b>
                      </td>
                      <td>{r.audit}</td>
                      <td>{r.enforce}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card" style={{ marginTop: "1rem" }}>
            <div className="card-title">🥊 Kyverno vs Gatekeeper (rút gọn)</div>
            <div className="table-wrap" style={{ overflowX: "auto" }}>
              <table style={{ fontSize: "0.76rem" }}>
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th>Gatekeeper</th>
                    <th>Kyverno</th>
                  </tr>
                </thead>
                <tbody>
                  {awsKyvernoGkRows.map((r) => (
                    <tr key={r.feature}>
                      <td>
                        <b>{r.feature}</b>
                      </td>
                      <td>{r.gatekeeper}</td>
                      <td>{r.kyverno}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="alert alert-green" style={{ marginTop: "0.75rem", fontSize: "0.8rem" }}>
              <span aria-hidden>💡</span>
              <span>{awsKyvernoProjectWhy}</span>
            </div>
          </div>

          <div className="card" style={{ marginTop: "1rem" }}>
            <div className="card-title">📄 Active policies (project)</div>
            <div className="table-wrap" style={{ marginTop: "0.5rem" }}>
              <table>
                <thead>
                  <tr>
                    <th>Policy</th>
                    <th>Type</th>
                    <th>Category</th>
                    <th>Mục đích</th>
                  </tr>
                </thead>
                <tbody>
                  {awsKyvernoActivePolicies.map((p) => (
                    <tr key={p.name}>
                      <td>
                        <b>{p.name}</b>
                      </td>
                      <td>{p.type}</td>
                      <td>{p.category}</td>
                      <td>{p.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <WikiCodeBlock filename="kyverno-policy.yaml">{awsKyvernoExamplePolicyYaml}</WikiCodeBlock>
          </div>

          <div className="section-header" id="repos" style={{ marginTop: "1.75rem" }}>
            <h2>📦 Repository structure</h2>
            <div className="section-line" />
          </div>

          <div className="grid-2" style={{ gap: "1rem" }}>
            {awsRepoCards.map((repo) => (
              <div
                key={repo.name}
                className="card"
                style={{
                  borderColor: "var(--border)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
              >
                <div style={{ fontFamily: "var(--font-wiki-mono), monospace", fontWeight: 700, color: "var(--accent-cyan)", fontSize: "0.95rem" }}>
                  {repo.name}
                </div>
                <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 600 }}>{repo.desc}</div>
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.6, margin: 0, flex: 1 }}>{repo.body}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                  {repo.tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontSize: "0.68rem",
                        padding: "0.2rem 0.45rem",
                        borderRadius: 4,
                        border: "1px solid var(--border)",
                        color: "var(--text-muted)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <footer className="wiki-aws-gitops__footer">Enterprise GitOps on AWS EKS · React port · DevOps Lab</footer>
      </div>
    </div>
  );
}
