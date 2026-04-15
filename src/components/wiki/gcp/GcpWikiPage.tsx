import { LearnPageHeader } from "@/components/layout/LearnPageHeader";
import type { BreadcrumbSegment } from "@/components/layout/DocsBreadcrumb";
import { wikiFontClassGcpFlux } from "@/lib/wikiFonts";
import {
  gcpDesignDecisions,
  gcpHeroPills,
  gcpHeroStats,
  gcpIamFolderCards,
  gcpIamGroupCards,
  gcpIamMatrixRows,
  gcpInterviewNatBullets,
  gcpInterviewQ2AwsEquivalentNote,
  gcpInterviewQ2ScenarioRows,
  gcpInterviewQ3CloudSqlSteps,
  gcpInterviewQ3GkeSteps,
  gcpInterviewQ3Intro,
  gcpInterviewQ3TerraformSnippet,
  gcpInterviewQ4AttackRows,
  gcpInterviewQ4DefenseShort,
  gcpInterviewQ4FlowLead,
  gcpInterviewQ5Rows,
  gcpMonitoringAwsVsGcpRows,
  gcpMonitoringHelmPainBullets,
  gcpMonitoringOperatorWinBullets,
  gcpMonitoringSectionTitle,
  gcpMonitoringWikiDiagramNote,
  gcpNavItems,
  gcpOverviewCards,
  gcpQuickRefColumns,
  gcpSecretsArchitectureNote,
  gcpSecretsCompareRows,
  gcpSecretsIntro,
  gcpSecurityDefenseProse,
  gcpSharedVpcCompareRows,
  gcpStackCompute,
  gcpStackIac,
  gcpStackNetworking,
  gcpStackSecurity,
  gcpTerraformLabelsSnippet,
  gcpWifCompareRows,
  gcpWifIntro,
} from "@/content/gcpPortfolio";
import { GcpInterviewQ3GcpLogsSvg } from "@/components/wiki/gcp/GcpInterviewQ3GcpLogsSvg";
import { GcpInterviewQ4GcpFlowSvg } from "@/components/wiki/gcp/GcpInterviewQ4GcpFlowSvg";
import { GcpLandingZoneFlowSvg } from "@/components/wiki/gcp/GcpLandingZoneFlowSvg";
import { GcpInterviewNatFlowSvg } from "@/components/wiki/gcp/GcpInterviewNatFlowSvg";
import { GcpInterviewQ2CompareSvg } from "@/components/wiki/gcp/GcpInterviewQ2CompareSvg";
import { GcpSharedVpcFullSvg } from "@/components/wiki/gcp/GcpSharedVpcFullSvg";
import { GcpWifRuntimeFlowSvg } from "@/components/wiki/gcp/GcpWifRuntimeFlowSvg";
import { GcpSecurityDefenseSvg } from "@/components/wiki/gcp/GcpSecurityDefenseSvg";
import { WikiCodeBlock } from "@/components/wiki/WikiCodeBlock";

import "@/styles/wiki/gcp-portfolio.css";
import "@/styles/wiki/wiki-code-block.css";

function pillClass(tone: (typeof gcpHeroPills)[0]["tone"]) {
  return `pill pill-${tone}`;
}

function overviewClass(accent: (typeof gcpOverviewCards)[0]["accent"]) {
  if (accent === "default") return "overview-card";
  return `overview-card ${accent}`;
}

function statNumClass(tone: (typeof gcpHeroStats)[0]["tone"]) {
  if (tone === "default") return "stat-num";
  return `stat-num ${tone}`;
}

export function GcpWikiPage({
  title,
  description,
  breadcrumb,
}: {
  title: string;
  description?: string;
  breadcrumb: BreadcrumbSegment[];
}) {
  return (
    <div className={`pb-12 ${wikiFontClassGcpFlux}`}>
      <LearnPageHeader title={title} description={description} breadcrumb={breadcrumb} />
      <div className="wiki-gcp">
        <div className="wiki-gcp__noise" aria-hidden />

        <nav className="wiki-gcp__nav" aria-label="Mục lục GCP portfolio">
          <div className="wiki-gcp__nav-brand">
            <span className="wiki-gcp__nav-dot" />
            GCP · Duy
          </div>
          <ul className="wiki-gcp__nav-links">
            {gcpNavItems.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <section className="hero">
          <div className="hero-content">
            <div className="gcp-dots" aria-hidden>
              <div className="gcp-dot" />
              <div className="gcp-dot" />
              <div className="gcp-dot" />
              <div className="gcp-dot" />
            </div>
            <div className="hero-badge">☁️ Google Cloud Platform Portfolio</div>
            <h1 className="hero-title">
              <span className="line-blue">GCP Cloud Engineer</span>
              <span className="line-dim">Enterprise Landing Zone · Networking · Security · IaC</span>
            </h1>
            <p className="hero-sub">
              Thiết kế và vận hành enterprise GCP environments với landing zone, Shared VPC, Private Service Connect, VPC Service
              Controls và toàn bộ infrastructure-as-code bằng Terraform.
            </p>
            <div className="tech-pills">
              {gcpHeroPills.map((p) => (
                <span key={p.label} className={pillClass(p.tone)}>
                  {p.label}
                </span>
              ))}
            </div>
            <div className="hero-stats">
              {gcpHeroStats.map((s) => (
                <div key={s.label} className="stat">
                  <span className={statNumClass(s.tone)}>{s.num}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <hr className="section-divider" />

        <section className="section" id="overview">
          <div className="section-label">01 — Overview</div>
          <h2 className="section-title">Tổng quan hệ thống GCP</h2>
          <div className="grid-3">
            {gcpOverviewCards.map((c) => (
              <div key={c.title} className={overviewClass(c.accent)}>
                <div className="overview-icon">{c.icon}</div>
                <div className="overview-title">{c.title}</div>
                <div className="overview-desc">{c.body}</div>
              </div>
            ))}
          </div>
          <div className="grid-2" style={{ marginTop: "1rem" }}>
            <div className="card">
              <div className="card-title">📐 Key Design Decisions</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {gcpDesignDecisions.map((d) => (
                  <div key={d.shortLabel} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                    <span className={`badge ${d.badgeClass}`}>{d.shortLabel}</span>
                    <span style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>{d.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <hr className="section-divider" />

        <section className="section" id="stack">
          <div className="section-label">02 — Tech Stack</div>
          <h2 className="section-title">Công nghệ sử dụng</h2>
          <div className="grid-2">
            <div className="card">
              <div className="card-title" style={{ color: "var(--gcp-blue)" }}>
                ⚙️ Compute &amp; Serverless
              </div>
              <table className="stack-table">
                <thead>
                  <tr>
                    <th>Service</th>
                    <th>Use Case</th>
                    <th>Config</th>
                  </tr>
                </thead>
                <tbody>
                  {gcpStackCompute.map((r) => (
                    <tr key={r.service}>
                      <td>
                        <b>{r.service}</b>
                      </td>
                      <td>{r.useCase}</td>
                      <td>
                        <span className={`badge ${r.badgeClass}`}>{r.badgeText}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="card">
              <div className="card-title" style={{ color: "var(--gcp-green)" }}>
                🌐 Networking
              </div>
              <table className="stack-table">
                <thead>
                  <tr>
                    <th>Service</th>
                    <th>Use Case</th>
                    <th>Detail</th>
                  </tr>
                </thead>
                <tbody>
                  {gcpStackNetworking.map((r) => (
                    <tr key={r.service}>
                      <td>
                        <b>{r.service}</b>
                      </td>
                      <td>{r.useCase}</td>
                      <td>
                        <span className={`badge ${r.badgeClass}`}>{r.badgeText}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="card">
              <div className="card-title" style={{ color: "var(--gcp-red)" }}>
                🔒 Security
              </div>
              <table className="stack-table">
                <thead>
                  <tr>
                    <th>Service</th>
                    <th>Role</th>
                    <th>Scope</th>
                  </tr>
                </thead>
                <tbody>
                  {gcpStackSecurity.map((r) => (
                    <tr key={r.service}>
                      <td>
                        <b>{r.service}</b>
                      </td>
                      <td>{r.useCase}</td>
                      <td>
                        <span className={`badge ${r.badgeClass}`}>{r.badgeText}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="card">
              <div className="card-title" style={{ color: "var(--gcp-yellow)" }}>
                🤖 IaC &amp; CI/CD
              </div>
              <table className="stack-table">
                <thead>
                  <tr>
                    <th>Tool</th>
                    <th>Role</th>
                    <th>Detail</th>
                  </tr>
                </thead>
                <tbody>
                  {gcpStackIac.map((r) => (
                    <tr key={r.service}>
                      <td>
                        <b>{r.service}</b>
                      </td>
                      <td>{r.useCase}</td>
                      <td>
                        <span className={`badge ${r.badgeClass}`}>{r.badgeText}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card" style={{ marginTop: "1rem" }}>
            <div className="card-title">📋 GCP Services — Quick Reference Map</div>
            <div className="grid-4" style={{ marginTop: "0.5rem" }}>
              {gcpQuickRefColumns.map((col) => {
                const border =
                  col.colorVar === "blue"
                    ? "rgba(66,133,244,0.15)"
                    : col.colorVar === "green"
                      ? "rgba(52,168,83,0.15)"
                      : col.colorVar === "red"
                        ? "rgba(234,67,53,0.15)"
                        : "rgba(251,188,4,0.15)";
                const titleColor =
                  col.colorVar === "blue"
                    ? "var(--gcp-blue)"
                    : col.colorVar === "green"
                      ? "var(--gcp-green)"
                      : col.colorVar === "red"
                        ? "var(--gcp-red)"
                        : "var(--gcp-yellow)";
                const bg =
                  col.colorVar === "blue"
                    ? "rgba(66,133,244,0.06)"
                    : col.colorVar === "green"
                      ? "rgba(52,168,83,0.06)"
                      : col.colorVar === "red"
                        ? "rgba(234,67,53,0.06)"
                        : "rgba(251,188,4,0.06)";
                return (
                  <div
                    key={col.title}
                    style={{
                      background: bg,
                      border: `1px solid ${border}`,
                      borderRadius: 3,
                      padding: "0.9rem",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "var(--font-wiki-mono),monospace",
                        fontSize: "0.68rem",
                        fontWeight: 700,
                        color: titleColor,
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        marginBottom: "0.6rem",
                      }}
                    >
                      {col.title}
                    </div>
                    <ul style={{ listStyle: "none", fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: 1.8, margin: 0, padding: 0 }}>
                      {col.items.map((li) => (
                        <li key={li}>{li}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <hr className="section-divider" />

        <section className="section" id="landingzone">
          <div className="section-label">03 — Landing Zone</div>
          <h2 className="section-title">Enterprise Landing Zone — Resource Hierarchy</h2>
          <div className="card" style={{ marginBottom: "1rem", borderLeft: "3px solid var(--gcp-blue)" }}>
            <div className="card-title">🎯 Tại sao cần Landing Zone?</div>
            <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.65, marginBottom: "0.75rem" }}>
              Landing Zone là <b>foundation</b> trước khi deploy bất kỳ workload nào. Không có Landing Zone, mỗi team tự tạo project →
              billing không kiểm soát, IAM loạn, network flat, không audit trail.
            </p>
            <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
              Với Landing Zone: centralized governance, Org Policies làm guardrail, networking nhất quán, audit logs và billing budgets
              tự động — theo GCP Cloud Adoption Framework (Learn · Lead · Scale · Secure).
            </p>
          </div>
          <div className="wiki-gcp__diagram-wrap">
            <GcpLandingZoneFlowSvg />
          </div>
        </section>

        <hr className="section-divider" />

        <section className="section" id="iam">
          <div className="section-label">03.5 — IAM Teams</div>
          <h2 className="section-title">👥 Multi-Team IAM — Production-Ready Access Design (GCP)</h2>
          <div className="card">
            <div className="card-title" style={{ color: "var(--gcp-blue)" }}>
              🧭 2 Tầng IAM — Landing Zone + Project Level
            </div>
            <div className="grid-2">
              <div
                style={{
                  background: "rgba(66,133,244,0.05)",
                  borderLeft: "3px solid var(--gcp-blue)",
                  padding: "0.6rem 0.8rem",
                  borderRadius: "0 4px 4px 0",
                }}
              >
                <div style={{ fontSize: "0.76rem", fontWeight: 700, color: "var(--gcp-blue)", marginBottom: "0.3rem" }}>
                  Tầng 1 — Landing Zone (Org-level)
                </div>
                <div style={{ fontSize: "0.77rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                  Google Groups synced từ Google Workspace/Okta → IAM bindings tại <b>Folder level</b> → Org Policies làm guardrail.
                  Define <em>ai được phép làm gì ở folder nào</em>.
                </div>
              </div>
              <div
                style={{
                  background: "rgba(52,168,83,0.05)",
                  borderLeft: "3px solid var(--gcp-green)",
                  padding: "0.6rem 0.8rem",
                  borderRadius: "0 4px 4px 0",
                }}
              >
                <div style={{ fontSize: "0.76rem", fontWeight: 700, color: "var(--gcp-green)", marginBottom: "0.3rem" }}>
                  Tầng 2 — Project Level
                </div>
                <div style={{ fontSize: "0.77rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                  IAM bindings chi tiết cho GKE, Cloud SQL, GCS, VM + K8s RBAC per-namespace. GCP không có SCP như AWS nhưng{" "}
                  <b>Org Policies</b> làm guardrail tương đương.
                </div>
              </div>
            </div>
          </div>

          <div className="card" style={{ marginTop: "1rem" }}>
            <div className="card-title" style={{ color: "var(--gcp-blue)" }}>
              🏢 Layer 1 — Google Workspace Groups + Org Policies
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))",
                gap: "0.4rem",
                marginBottom: "0.75rem",
              }}
            >
              {gcpIamGroupCards.map((g) => {
                const border =
                  g.colorVar === "green"
                    ? "rgba(52,168,83,0.25)"
                    : g.colorVar === "blue"
                      ? "rgba(66,133,244,0.25)"
                      : g.colorVar === "yellow"
                        ? "rgba(251,188,4,0.25)"
                        : g.colorVar === "red"
                          ? "rgba(234,67,53,0.25)"
                          : "rgba(139,92,246,0.25)";
                const fg =
                  g.colorVar === "green"
                    ? "var(--gcp-green)"
                    : g.colorVar === "blue"
                      ? "var(--gcp-blue)"
                      : g.colorVar === "yellow"
                        ? "var(--gcp-yellow)"
                        : g.colorVar === "red"
                          ? "var(--gcp-red)"
                          : "#a78bfa";
                return (
                  <div
                    key={g.id}
                    style={{
                      textAlign: "center",
                      padding: "0.5rem",
                      background: "rgba(66,133,244,0.04)",
                      border: `1px solid ${border}`,
                      borderRadius: 4,
                    }}
                  >
                    <div style={{ fontSize: "0.75rem", fontWeight: 700, color: fg }}>{g.id}</div>
                    <div style={{ fontSize: "0.68rem", color: "var(--text-muted)", marginTop: "0.2rem" }}>{g.subtitle}</div>
                  </div>
                );
              })}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "0.5rem" }}>
              {gcpIamFolderCards.map((f) => {
                const b =
                  f.accent === "green"
                    ? "rgba(52,168,83,0.15)"
                    : f.accent === "blue"
                      ? "rgba(66,133,244,0.15)"
                      : "rgba(234,67,53,0.15)";
                const t =
                  f.accent === "green" ? "var(--gcp-green)" : f.accent === "blue" ? "var(--gcp-blue)" : "var(--gcp-red)";
                return (
                  <div
                    key={f.title}
                    style={{
                      fontSize: "0.74rem",
                      background: "rgba(0,0,0,0.2)",
                      border: `1px solid ${b}`,
                      borderRadius: 3,
                      padding: "0.4rem 0.6rem",
                    }}
                  >
                    <b style={{ color: t }}>{f.title}</b>
                    <br />
                    <span style={{ color: "var(--text-muted)", whiteSpace: "pre-line" }}>{f.body}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card" style={{ marginTop: "1rem" }}>
            <div className="card-title" style={{ color: "var(--gcp-yellow)" }}>
              🗂️ Layer 2+3 — Team × Resource Access Matrix
            </div>
            <div style={{ overflowX: "auto" }}>
              <table className="stack-table" style={{ fontSize: "0.75rem", minWidth: "640px" }}>
                <thead>
                  <tr>
                    <th>Team</th>
                    <th>GKE PROD</th>
                    <th>Cloud SQL</th>
                    <th>GCS</th>
                    <th>BigQuery</th>
                    <th>VM / IAP</th>
                    <th>Secret Mgr</th>
                  </tr>
                </thead>
                <tbody>
                  {gcpIamMatrixRows.map((r) => (
                    <tr key={r.team}>
                      <td>
                        <b style={{ color: r.teamColor }}>{r.team}</b>
                      </td>
                      <td>{r.gke}</td>
                      <td>{r.sql}</td>
                      <td>{r.gcs}</td>
                      <td>{r.bq}</td>
                      <td>{r.vm}</td>
                      <td>{r.sm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <hr className="section-divider" />

        <section className="section" id="networking">
          <div className="section-label">04 — Networking</div>
          <h2 className="section-title">GCP Networking Deep Dive</h2>
          <div className="card">
            <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>
              Shared VPC tách <b>network governance</b> (host project quản subnets, firewall, routes) khỏi <b>service projects</b> gắn
              workload. Private Service Connect thay VPC peering cho kết nối dịch vụ nội bộ; Cloud NAT + Cloud Router cho egress có
              kiểm soát. Chi tiết Shared VPC và bảng so sánh với peering nằm ở mục <a href="#sharedvpc">Shared VPC Deep Dive</a>.
            </p>
          </div>
        </section>

        <hr className="section-divider" />

        <section className="section" id="sharedvpc">
          <div className="section-label">06 — Shared VPC Deep Dive</div>
          <h2 className="section-title">Shared VPC — Enterprise Production Architecture</h2>
          <div className="card" style={{ marginBottom: "1rem", borderLeft: "3px solid var(--gcp-blue)" }}>
            <div className="card-title">🤔 Folders làm gì? Tại sao cần Shared VPC?</div>
            <div className="grid-2" style={{ gap: "1.25rem" }}>
              <div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--gcp-yellow)",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    marginBottom: "0.6rem",
                  }}
                >
                  📁 Folders — Group + Governance boundary
                </div>
                <p style={{ fontSize: "0.83rem", color: "var(--text-secondary)", lineHeight: 1.65, marginBottom: "0.75rem" }}>
                  Folder là <b>logical container</b> nhóm projects có cùng governance. Org Policies và IAM <b>kế thừa từ trên xuống</b> —
                  set một lần ở folder, projects bên trong inherit.
                </p>
                <ul style={{ fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: 1.7, margin: 0, paddingLeft: "1.1rem" }}>
                  <li>
                    <b>Environment isolation:</b> Prod / Non-Prod / Management folder → tách blast radius.
                  </li>
                  <li>
                    <b>IAM delegation:</b> grant folder-level role → áp dụng xuống mọi project trong folder.
                  </li>
                  <li>
                    <code>compute.restrictSharedVpcSubnetworks</code> per folder → team chỉ dùng subnet được gán.
                  </li>
                </ul>
              </div>
              <div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--gcp-blue)",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    marginBottom: "0.6rem",
                  }}
                >
                  🌐 Shared VPC — Tại sao không dùng VPC Peering?
                </div>
                <table className="stack-table" style={{ margin: 0, fontSize: "0.78rem" }}>
                  <thead>
                    <tr>
                      <th />
                      <th>VPC Peering</th>
                      <th>Shared VPC</th>
                    </tr>
                  </thead>
                  <tbody>
                    {gcpSharedVpcCompareRows.map((row) => (
                      <tr key={row.dim}>
                        <td>
                          <b>{row.dim}</b>
                        </td>
                        <td>{row.peering}</td>
                        <td>{row.shared}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)", marginTop: "0.6rem", lineHeight: 1.6 }}>
                  <b>Key insight:</b> Shared VPC giảm nhu cầu replicate cùng một giải pháp trên mỗi project — ví dụ một Cloud Interconnect
                  cho toàn bộ service projects.
                </p>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-title">🗺️ Production-Ready Shared VPC — Full Architecture (asia-southeast1)</div>
            <GcpSharedVpcFullSvg />
          </div>
        </section>

        <hr className="section-divider" />

        <section className="section" id="interview">
          <div className="section-label">04.5 — Interview Q&amp;A</div>
          <h2 className="section-title">🎯 GCP Interview Deep Dive — Hay Bị Hỏi</h2>
          <div className="card" style={{ borderLeft: "3px solid var(--gcp-green)" }}>
            <div className="card-title" style={{ color: "var(--gcp-green)" }}>
              ❓ Q1 — GCP tương đương NAT GW / Internet GW của AWS là gì?
            </div>
            <div className="grid-2" style={{ gap: "1rem", marginBottom: "0.75rem" }}>
              <div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "var(--gcp-blue)",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    marginBottom: "0.5rem",
                  }}
                >
                  GCP: Không có &quot;Internet Gateway&quot; tường minh
                </div>
                <ul style={{ fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: 1.65, margin: 0, paddingLeft: "1.1rem" }}>
                  {gcpInterviewNatBullets.noIgw.map((x) => (
                    <li key={x} style={{ marginBottom: "0.35rem" }}>
                      {x}
                    </li>
                  ))}
                </ul>
                <div
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "var(--gcp-yellow)",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    margin: "0.6rem 0 0.4rem",
                  }}
                >
                  Cloud NAT — outbound only
                </div>
                <ul style={{ fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: 1.65, margin: 0, paddingLeft: "1.1rem" }}>
                  {gcpInterviewNatBullets.cloudNat.map((x) => (
                    <li key={x} style={{ marginBottom: "0.35rem" }}>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <GcpInterviewNatFlowSvg />
              </div>
            </div>
          </div>

          <div className="card" style={{ marginTop: "1rem", borderLeft: "3px solid var(--gcp-blue)" }}>
            <div className="card-title" style={{ color: "var(--gcp-blue)" }}>
              ❓ Q2 — PSC vs VPC Peering vs Shared VPC — khi nào dùng cái nào?
            </div>
            <GcpInterviewQ2CompareSvg />
            <div style={{ overflowX: "auto", marginTop: "0.75rem" }}>
              <table className="stack-table" style={{ fontSize: "0.77rem", minWidth: "560px" }}>
                <thead>
                  <tr>
                    <th>Scenario</th>
                    <th>Dùng gì</th>
                    <th>Lý do</th>
                  </tr>
                </thead>
                <tbody>
                  {gcpInterviewQ2ScenarioRows.map((r) => (
                    <tr key={r.scenario}>
                      <td>{r.scenario}</td>
                      <td>
                        <b>{r.choice}</b>
                      </td>
                      <td>{r.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div
              className="note-box"
              style={{
                marginTop: "0.6rem",
                borderColor: "rgba(52,168,83,0.25)",
                background: "rgba(52,168,83,0.03)",
                fontSize: "0.8rem",
                padding: "0.6rem 0.75rem",
              }}
            >
              <span style={{ marginRight: "0.35rem" }}>💡</span>
              <b>GCP vs AWS tương đương:</b> {gcpInterviewQ2AwsEquivalentNote}
            </div>
          </div>

          <div className="card" style={{ marginTop: "1rem", borderLeft: "3px solid var(--gcp-yellow)" }}>
            <div className="card-title" style={{ color: "var(--gcp-yellow)" }}>
              ❓ Q3 — Cloud SQL logs + GKE workload logs → Cloud Logging / Elasticsearch
            </div>
            <p style={{ fontSize: "0.83rem", color: "var(--text-secondary)", lineHeight: 1.65, marginBottom: "0.75rem" }}>
              {gcpInterviewQ3Intro}
            </p>
            <div className="grid-2" style={{ gap: "1rem" }}>
              <div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "var(--gcp-yellow)",
                    marginBottom: "0.4rem",
                  }}
                >
                  Cloud SQL → Cloud Logging
                </div>
                <ul style={{ fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: 1.65, margin: 0, paddingLeft: "1.1rem" }}>
                  {gcpInterviewQ3CloudSqlSteps.map((x) => (
                    <li key={x} style={{ marginBottom: "0.35rem" }}>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "var(--gcp-blue)",
                    marginBottom: "0.4rem",
                  }}
                >
                  GKE workload logs
                </div>
                <ul style={{ fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: 1.65, margin: 0, paddingLeft: "1.1rem" }}>
                  {gcpInterviewQ3GkeSteps.map((x) => (
                    <li key={x} style={{ marginBottom: "0.35rem" }}>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <WikiCodeBlock filename="terraform (Cloud SQL + sinks)">{gcpInterviewQ3TerraformSnippet}</WikiCodeBlock>
            <div style={{ marginTop: "0.75rem" }}>
              <GcpInterviewQ3GcpLogsSvg />
            </div>
          </div>

          <div className="card" style={{ marginTop: "1rem", borderLeft: "3px solid var(--gcp-red)" }}>
            <div className="card-title" style={{ color: "var(--gcp-red)" }}>
              ❓ Q4 — Internet → private GKE service + xử lý tấn công (GCP)
            </div>
            <p style={{ fontSize: "0.83rem", color: "var(--text-secondary)", lineHeight: 1.65, marginBottom: "0.75rem" }}>
              {gcpInterviewQ4FlowLead}
            </p>
            <GcpInterviewQ4GcpFlowSvg />
            <div
              style={{
                fontSize: "0.78rem",
                fontWeight: 700,
                color: "var(--gcp-red)",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                marginBottom: "0.5rem",
                marginTop: "0.75rem",
              }}
            >
              Tấn công phổ biến &amp; lớp phòng thủ GCP
            </div>
            <div style={{ overflowX: "auto" }}>
              <table className="stack-table" style={{ fontSize: "0.76rem", minWidth: "640px" }}>
                <thead>
                  <tr>
                    <th>Kiểu</th>
                    <th>Layer</th>
                    <th>Defense</th>
                    <th>Detect</th>
                  </tr>
                </thead>
                <tbody>
                  {gcpInterviewQ4AttackRows.map((r) => (
                    <tr key={r.attack}>
                      <td>
                        <b>{r.attack}</b>
                      </td>
                      <td>{r.layer}</td>
                      <td>{r.defense}</td>
                      <td>{r.detect}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div
              className="note-box"
              style={{
                marginTop: "0.6rem",
                borderColor: "rgba(234,67,53,0.2)",
                background: "rgba(234,67,53,0.03)",
                fontSize: "0.8rem",
                padding: "0.6rem 0.75rem",
              }}
            >
              <span style={{ marginRight: "0.35rem" }}>💡</span>
              <b>Trả lời ngắn:</b> {gcpInterviewQ4DefenseShort}
            </div>
          </div>

          <div className="card" style={{ marginTop: "1rem" }}>
            <div className="card-title">📋 Q5 — Quick Reference — &quot;Khi nào dùng gì&quot; (GCP)</div>
            <div style={{ overflowX: "auto" }}>
              <table className="stack-table" style={{ fontSize: "0.76rem", minWidth: "720px" }}>
                <thead>
                  <tr>
                    <th>Scenario</th>
                    <th>GCP solution</th>
                    <th>Tránh</th>
                  </tr>
                </thead>
                <tbody>
                  {gcpInterviewQ5Rows.map((r) => (
                    <tr key={r.scenario}>
                      <td>{r.scenario}</td>
                      <td>
                        <b>{r.solution}</b>
                      </td>
                      <td>{r.avoid}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <hr className="section-divider" />

        <section className="section" id="security">
          <div className="section-label">05 — Security</div>
          <h2 className="section-title">GCP Security Deep Dive — Defense in Depth</h2>
          <div className="card" style={{ marginBottom: "1rem" }}>
            <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>{gcpSecurityDefenseProse}</p>
          </div>
          <div className="card">
            <div className="card-title">🛡️ Security Architecture — Defense in Depth (tổng quan)</div>
            <GcpSecurityDefenseSvg />
          </div>
        </section>

        <hr className="section-divider" />

        <section className="section" id="iac">
          <div className="section-label">05.5 — IaC</div>
          <h2 className="section-title">Terraform Modules — Resource Labeling Convention</h2>
          <div className="card" style={{ borderLeft: "3px solid var(--gcp-yellow)" }}>
            <div className="card-title" style={{ color: "var(--gcp-yellow)" }}>
              🏷️ GCP Resource Labeling — Cost Allocation &amp; Module Attribution
            </div>
            <p style={{ fontSize: "0.83rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
              Mọi Terraform module follow pattern labeling nhất quán: label derive từ <code>basename(abspath(path.module))</code> — Cost
              breakdown chính xác theo team/product; <code>terraform-module</code> tự cập nhật khi rename folder.
            </p>
            <WikiCodeBlock filename="modules/_common/labels.tf (pattern)">{gcpTerraformLabelsSnippet}</WikiCodeBlock>
          </div>
        </section>

        <hr className="section-divider" />

        <section className="section" id="monitoring">
          <div className="section-label">07 — Monitoring</div>
          <h2 className="section-title">{gcpMonitoringSectionTitle}</h2>
          <div className="card" style={{ marginBottom: "1rem", borderLeft: "3px solid var(--gcp-blue)" }}>
            <div className="card-title">⚡ Tại sao migrate từ VM Cluster (Helm) → vm-operator trên GCP?</div>
            <div className="grid-2" style={{ gap: "0.75rem", marginTop: "0.5rem" }}>
              <div
                className="note-box"
                style={{ borderColor: "rgba(234,67,53,0.2)", background: "rgba(234,67,53,0.03)" }}
              >
                <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--gcp-red)", marginBottom: "0.5rem" }}>
                  ❌ Trước: Helm per project
                </div>
                <ul style={{ fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: 1.6, margin: 0, paddingLeft: "1.1rem" }}>
                  {gcpMonitoringHelmPainBullets.map((x) => (
                    <li key={x} style={{ marginBottom: "0.3rem" }}>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className="note-box"
                style={{ borderColor: "rgba(52,168,83,0.2)", background: "rgba(52,168,83,0.03)" }}
              >
                <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--gcp-green)", marginBottom: "0.5rem" }}>
                  ✅ Sau: victoria-metrics-operator
                </div>
                <ul style={{ fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: 1.6, margin: 0, paddingLeft: "1.1rem" }}>
                  {gcpMonitoringOperatorWinBullets.map((x) => (
                    <li key={x} style={{ marginBottom: "0.3rem" }}>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-title">⚔️ VictoriaMetrics trên GCP vs AWS — Key Differences</div>
            <div style={{ overflowX: "auto" }}>
              <table className="stack-table" style={{ fontSize: "0.76rem", minWidth: "720px" }}>
                <thead>
                  <tr>
                    <th>Component</th>
                    <th>AWS (EKS)</th>
                    <th>GCP (GKE Autopilot)</th>
                    <th>Lý do khác nhau</th>
                  </tr>
                </thead>
                <tbody>
                  {gcpMonitoringAwsVsGcpRows.map((r) => (
                    <tr key={r.component}>
                      <td>
                        <b>{r.component}</b>
                      </td>
                      <td>{r.aws}</td>
                      <td>{r.gcp}</td>
                      <td>{r.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.75rem", lineHeight: 1.55 }}>
              {gcpMonitoringWikiDiagramNote}
            </p>
          </div>
        </section>

        <hr className="section-divider" />

        <section className="section" id="secrets">
          <div className="section-label">08.5 — Secrets</div>
          <h2 className="section-title">Secrets Management — OpenBao/Vault + ESO trên GCP</h2>
          <div className="card" style={{ marginBottom: "1rem", borderLeft: "3px solid var(--gcp-green)" }}>
            <div className="card-title" style={{ color: "var(--gcp-green)" }}>
              GCP Secret Manager vs OpenBao/Vault + ESO — So sánh và Use Cases
            </div>
            <p style={{ fontSize: "0.83rem", color: "var(--text-secondary)", lineHeight: 1.65, marginBottom: "0.75rem" }}>
              {gcpSecretsIntro}
            </p>
            <div style={{ overflowX: "auto" }}>
              <table className="stack-table" style={{ fontSize: "0.76rem", minWidth: "640px" }}>
                <thead>
                  <tr>
                    <th>Tiêu chí</th>
                    <th>GCP Secret Manager</th>
                    <th>OpenBao / Vault</th>
                    <th>ESO</th>
                  </tr>
                </thead>
                <tbody>
                  {gcpSecretsCompareRows.map((r) => (
                    <tr key={r.criterion}>
                      <td>
                        <b>{r.criterion}</b>
                      </td>
                      <td>{r.sm}</td>
                      <td>{r.vault}</td>
                      <td>{r.eso}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem", lineHeight: 1.55 }}>
              {gcpSecretsArchitectureNote}
            </p>
          </div>
        </section>

        <hr className="section-divider" />

        <section className="section" id="wif">
          <div className="section-label">08 — Workload Identity</div>
          <h2 className="section-title">GCP Workload Identity Federation — Deep Dive</h2>
          <div className="card" style={{ marginBottom: "1rem", borderLeft: "3px solid var(--gcp-green)" }}>
            <div className="card-title" style={{ color: "var(--gcp-green)" }}>
              🤔 GCP dùng gì? So sánh với AWS IRSA và Pod Identity
            </div>
            <p style={{ fontSize: "0.83rem", color: "var(--text-secondary)", lineHeight: 1.65, marginBottom: "0.75rem" }}>
              {gcpWifIntro}
            </p>
            <div style={{ marginBottom: "0.75rem" }}>
              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--accent-cyan)", marginBottom: "0.35rem" }}>
                Runtime flow (rút gọn)
              </div>
              <GcpWifRuntimeFlowSvg />
            </div>
            <div style={{ overflowX: "auto" }}>
              <table className="stack-table" style={{ fontSize: "0.75rem", minWidth: "640px" }}>
                <thead>
                  <tr>
                    <th />
                    <th>AWS IRSA</th>
                    <th>AWS Pod Identity</th>
                    <th>GCP WIF</th>
                  </tr>
                </thead>
                <tbody>
                  {gcpWifCompareRows.map((r) => (
                    <tr key={r.label}>
                      <td>
                        <b>{r.label}</b>
                      </td>
                      <td>{r.awsIrsa}</td>
                      <td>{r.awsPodId}</td>
                      <td>{r.gcp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.65rem", lineHeight: 1.55 }}>
              Wiki HTML có thêm flow runtime (metadata server → STS → GCP API) và các bước Terraform setup — có thể mở file gốc khi cần
              chi tiết từng bước; bảng trên bao phủ semantics chính (Tier A).
            </p>
          </div>
        </section>

        <footer className="wiki-gcp__footer">GCP Cloud Engineer portfolio · React port · DevOps Lab</footer>
      </div>
    </div>
  );
}
