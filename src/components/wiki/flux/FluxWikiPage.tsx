import { Fragment } from "react";
import { LearnPageHeader } from "@/components/layout/LearnPageHeader";
import type { BreadcrumbSegment } from "@/components/layout/DocsBreadcrumb";
import { wikiFontClassGcpFlux } from "@/lib/wikiFonts";
import {
  fluxCompareRows,
  fluxD2ReposIntro,
  fluxOverviewArchNodes,
  fluxTocItems,
} from "@/content/fluxKyvernoWiki";
import { fluxWikiDetailedSections } from "@/content/fluxWikiDetailedSections";
import { FluxD2FullArchitectureSvg } from "@/components/wiki/flux/FluxD2FullArchitectureSvg";
import { FluxGitlessPipelineSvg } from "@/components/wiki/flux/FluxGitlessPipelineSvg";
import { WikiCodeBlock } from "@/components/wiki/WikiCodeBlock";

import "@/styles/wiki/flux-wiki.css";
import "@/styles/wiki/wiki-code-block.css";

export function FluxWikiPage({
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
      <div className="wiki-flux">
        <div className="hero">
          <div className="hero-inner">
            <div className="badge-row">
              <span className="badge badge-green">Flux Operator</span>
              <span className="badge badge-blue">Gitless GitOps</span>
              <span className="badge badge-purple">Kyverno Policies</span>
              <span className="badge badge-orange">Ephemeral Envs</span>
              <span className="badge badge-red">D2 Reference Arch</span>
            </div>
            <h1>
              Flux Operator + Kyverno
              <br />
              <span>Production Platform Guide</span>
            </h1>
            <p className="hero-sub">
              Deep dive: Gitless GitOps với OCI Artifacts, Helm Chart production-ready, Ephemeral Environments từ GitHub PR, và Kyverno
              policies tích hợp native với Flux Operator APIs — dùng Kind để test local.
            </p>
            <div className="hero-meta">
              <span>
                <span className="dot" />
                D2 Reference Architecture
              </span>
              <span>
                <span className="dot" style={{ background: "var(--accent2)" }} />
                EKS + GKE multi-cloud
              </span>
              <span>
                <span className="dot" style={{ background: "var(--accent5)" }} />
                FluxInstance / ResourceSet / ResourceSetInputProvider
              </span>
              <span>
                <span className="dot" style={{ background: "var(--accent3)" }} />
                Kind local dev
              </span>
            </div>
          </div>
        </div>

        <div className="toc-bar">
          <nav className="toc-inner" aria-label="Mục lục Flux">
            {fluxTocItems.map((item) => (
              <a key={item.id} className="toc-link" href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="main">
          <div className="content">
            <div className="section" id="overview">
              <div className="section-header">
                <span className="section-num">00 — OVERVIEW</span>
                <h2>D2 Architecture: Tại sao Flux Operator thay đổi mọi thứ</h2>
              </div>

              <p>
                Flux D2 Reference Architecture là sự tiến hóa lớn nhất của GitOps. Thay vì Flux trỏ vào Git repository để sync, toàn bộ
                configuration được đóng gói thành <strong>signed OCI Artifacts</strong> và push lên container registry. Flux Operator sau
                đó pull artifact này xuống cluster — Git không còn trong delivery path.
              </p>

              <div className="arch-diagram">
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" }}>
                  {fluxOverviewArchNodes.map((n, i) => (
                    <Fragment key={n.title}>
                      <div className={`arch-node ${n.highlight}`} style={{ flex: "1 1 160px", minWidth: "140px" }}>
                        <div className="arch-node-title">{n.title}</div>
                        <div className="arch-node-desc">{n.description}</div>
                      </div>
                      {i < fluxOverviewArchNodes.length - 1 ? (
                        <span className="arch-arrow-static" aria-hidden>
                          →
                        </span>
                      ) : null}
                    </Fragment>
                  ))}
                </div>
              </div>

              <div className="callout key">
                <span className="callout-icon">🔑</span>
                <div className="callout-body">
                  <strong>Core insight</strong> — Với Flux Operator, bạn không cần Kyverno để <em>generate resources</em> hay{" "}
                  <em>clone secrets</em> hay <em>inject labels</em> — những việc đó Flux Operator làm native. Kyverno chỉ làm những gì
                  nó giỏi nhất: <strong>validate, enforce security policy, và block bad actors</strong>.
                </div>
              </div>

              <h3>So sánh: Trước vs Sau Flux Operator</h3>
              <table className="compare-table">
                <thead>
                  <tr>
                    <th>Concern</th>
                    <th className="col-b">Trước (Flux CLI + Kustomize overlays)</th>
                    <th className="col-c">Sau (Flux Operator D2)</th>
                  </tr>
                </thead>
                <tbody>
                  {fluxCompareRows.map((row) => (
                    <tr key={row.concern}>
                      <td>{row.concern}</td>
                      <td className="col-b">{row.before}</td>
                      <td className="col-c">{row.after}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="divider" />

            <div className="section" id="helm-chart">
              <div className="section-header">
                <span className="section-num">{fluxD2ReposIntro.sectionNum}</span>
                <h2>{fluxD2ReposIntro.title}</h2>
              </div>
              <p>{fluxD2ReposIntro.body}</p>

              <div className="wiki-flux__diagram-wrap" style={{ padding: 0 }}>
                <div
                  style={{
                    padding: "12px 20px 8px",
                    fontFamily: "var(--font-wiki-mono),monospace",
                    fontSize: "9px",
                    letterSpacing: "0.15em",
                    color: "var(--text3)",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  D2 REFERENCE ARCHITECTURE — FULL OVERVIEW
                </div>
                <div style={{ padding: "12px" }}>
                  <FluxD2FullArchitectureSvg />
                </div>
              </div>

              <p style={{ marginTop: "1.25rem" }}>
                Pipeline Gitless (OCI) rút gọn — cùng luồng với diagram trên: build artifact, ký Cosign, Flux verify trước apply.
              </p>
              <div className="wiki-flux__diagram-wrap" style={{ padding: "12px" }}>
                <FluxGitlessPipelineSvg />
              </div>
            </div>

            {fluxWikiDetailedSections.map((s) => (
              <div key={s.id}>
                <div className="divider" />
                <div className="section" id={s.id}>
                  <div className="section-header">
                    <span className="section-num">{s.sectionNum}</span>
                    <h2>{s.title}</h2>
                  </div>
                  {s.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {s.timeDeliveryMatrix?.length ? (
                    <div style={{ overflowX: "auto", margin: "1rem 0" }}>
                      <table
                        style={{
                          width: "100%",
                          borderCollapse: "collapse",
                          fontSize: "0.85rem",
                          border: "1px solid var(--border)",
                          borderRadius: 8,
                        }}
                      >
                        <thead>
                          <tr style={{ background: "rgba(0,180,216,0.08)" }}>
                            <th style={{ textAlign: "left", padding: "0.5rem 0.65rem" }}>Industry</th>
                            <th style={{ textAlign: "left", padding: "0.5rem 0.65rem" }}>Window</th>
                            <th style={{ textAlign: "left", padding: "0.5rem 0.65rem" }}>Cron</th>
                            <th style={{ textAlign: "left", padding: "0.5rem 0.65rem" }}>Duration</th>
                          </tr>
                        </thead>
                        <tbody>
                          {s.timeDeliveryMatrix.map((row) => (
                            <tr key={row.industry + row.cron} style={{ borderTop: "1px solid var(--border)" }}>
                              <td style={{ padding: "0.45rem 0.65rem" }}>{row.industry}</td>
                              <td style={{ padding: "0.45rem 0.65rem", color: "var(--text2)" }}>{row.window}</td>
                              <td style={{ padding: "0.45rem 0.65rem", fontFamily: "var(--font-mono, monospace)", fontSize: "0.8rem" }}>
                                {row.cron}
                              </td>
                              <td style={{ padding: "0.45rem 0.65rem", color: "var(--text2)" }}>{row.duration}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                  {s.cicdPhases ? (
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.65rem",
                        margin: "1rem 0",
                      }}
                    >
                      {s.cicdPhases.map((ph) => (
                        <div
                          key={ph.label}
                          style={{
                            display: "grid",
                            gridTemplateColumns: "minmax(72px, auto) 1fr",
                            gap: "0.75rem",
                            alignItems: "start",
                            padding: "0.65rem 0.75rem",
                            borderRadius: 8,
                            border: "1px solid var(--border)",
                            background: "rgba(255,255,255,0.02)",
                          }}
                        >
                          <span
                            style={{
                              fontSize: "0.68rem",
                              fontWeight: 700,
                              letterSpacing: "0.06em",
                              color: "var(--accent2)",
                              padding: "0.2rem 0.45rem",
                              borderRadius: 6,
                              border: "1px solid rgba(0,180,216,0.25)",
                              background: "rgba(0,180,216,0.06)",
                              justifySelf: "start",
                            }}
                          >
                            {ph.label}
                          </span>
                          <div>
                            <div style={{ fontWeight: 600, marginBottom: "0.25rem" }}>{ph.title}</div>
                            <div style={{ fontSize: "0.88rem", color: "var(--text2)", lineHeight: 1.55 }}>{ph.body}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : null}
                  {s.codeBlocks?.map((cb) => (
                    <WikiCodeBlock key={cb.filename} filename={cb.filename}>
                      {cb.code}
                    </WikiCodeBlock>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <footer className="wiki-flux__footer">Flux Operator + Kyverno · React port · DevOps Lab</footer>
      </div>
    </div>
  );
}
