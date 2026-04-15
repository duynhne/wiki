"use client";

import { useState } from "react";
import { LearnPageHeader } from "@/components/layout/LearnPageHeader";
import { breadcrumbHubAwsGithubOidc } from "@/config/awsBreadcrumbs";
import {
  OIDC_CHECKLIST_AWS,
  OIDC_CHECKLIST_GITHUB,
  OIDC_COMPARISON_ROWS,
  OIDC_GLOSSARY,
  OIDC_GLOSSARY_ORDER,
  type OidcGlossaryId,
  OIDC_STEPS,
} from "@/config/githubOidcContent";
import { OidcArchitectureSvg } from "./OidcArchitectureSvg";

function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="mt-3 overflow-x-auto rounded-lg border border-slate-700 bg-slate-950/90 p-4 text-left text-xs leading-relaxed text-slate-200">
      <code>{children}</code>
    </pre>
  );
}

export function GithubActionsOidcContent() {
  const [activeComp, setActiveComp] = useState<OidcGlossaryId>("gha");
  const [stepIdx, setStepIdx] = useState(0);
  const comp = OIDC_GLOSSARY[activeComp];
  const step = OIDC_STEPS[stepIdx];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <LearnPageHeader
        breadcrumb={breadcrumbHubAwsGithubOidc}
        title="GitHub Actions → AWS qua OIDC"
        description="Giải thích từng thành phần · Tại sao cần · Cách hoạt động — không cần lưu AWS access key trên GitHub."
      />

      {/* Comparison */}
      <section className="mt-10">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Tại sao không dùng Access Key như cũ?
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-700">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-700 bg-slate-900/80">
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
                  Tiêu chí
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
                  Static AWS Access Key
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
                  OIDC (không cần key)
                </th>
              </tr>
            </thead>
            <tbody>
              {OIDC_COMPARISON_ROWS.map((row) => (
                <tr key={row.criterion} className="border-b border-slate-800 even:bg-slate-900/30">
                  <td className="px-4 py-3 text-slate-300">{row.criterion}</td>
                  <td className="px-4 py-3 text-slate-400">{row.staticKey}</td>
                  <td className="px-4 py-3 text-slate-400">{row.oidc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Glossary */}
      <section className="mt-14">
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Các thành phần — chọn để xem chi tiết
        </h2>
        <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {OIDC_GLOSSARY_ORDER.map((id) => {
            const g = OIDC_GLOSSARY[id];
            const isActive = activeComp === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveComp(id)}
                aria-pressed={isActive}
                className={`rounded-lg border p-3 text-left transition-colors ${
                  isActive
                    ? "border-sky-500/70 bg-sky-950/40"
                    : "border-slate-700 bg-slate-900/40 hover:border-slate-600"
                }`}
              >
                <div
                  className="mb-2 flex h-8 w-8 items-center justify-center rounded-md text-sm font-bold"
                  style={{ background: `${g.color}22`, color: g.color }}
                >
                  {id === "gha" ? "▶" : id === "oidc" ? "ID" : id === "idp" ? "⬡" : id === "role" ? "◈" : "STS"}
                </div>
                <div className="text-sm font-semibold text-white">{g.name}</div>
                <div className="mt-0.5 text-[11px] text-slate-500">{g.tag}</div>
              </button>
            );
          })}
        </div>
        <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-5">
          <h3 className="mb-2 text-base font-semibold" style={{ color: comp.color }}>
            {comp.title}
          </h3>
          <p className="mb-3 text-sm text-slate-500">{comp.why}</p>
          <div
            className="text-sm leading-relaxed text-slate-300 [&_strong]:text-white"
            dangerouslySetInnerHTML={{ __html: comp.bodyHtml }}
          />
        </div>
      </section>

      {/* SVG */}
      <section className="mt-14">
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Kiến trúc tổng quan</h2>
        <div className="df-svg-canvas overflow-hidden rounded-xl border border-slate-700 bg-slate-900/50 p-3 shadow-inner lg:p-4">
          <div className="diagram-fragment github-oidc-arch">
            <OidcArchitectureSvg />
          </div>
        </div>
      </section>

      {/* Stepper */}
      <section className="mt-14">
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Luồng hoạt động từng bước
        </h2>
        <div className="overflow-hidden rounded-xl border border-slate-700">
          <div className="flex overflow-x-auto border-b border-slate-700 bg-slate-900/60">
            {OIDC_STEPS.map((s, i) => (
              <button
                key={s.tab}
                type="button"
                onClick={() => setStepIdx(i)}
                className={`min-w-[5.5rem] flex-1 px-2 py-3 text-center text-xs transition-colors ${
                  stepIdx === i
                    ? "border-b-2 border-sky-500 font-medium text-sky-400"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <span className="mr-1 inline-flex h-[18px] w-[18px] items-center justify-center rounded-full bg-slate-800 text-[11px]">
                  {i + 1}
                </span>
                {s.tab}
              </button>
            ))}
          </div>
          <div className="bg-slate-950/30 p-5">
            <div key={step.tab}>
              <h3 className="text-base font-semibold text-white">{step.title}</h3>
              <p className="mt-1 text-sm text-slate-500">{step.desc}</p>
              <CodeBlock>{step.code}</CodeBlock>
              {step.note ? (
                <div className="mt-4 border-l-4 border-sky-600/80 bg-sky-950/30 py-2 pl-4 pr-3 text-sm text-slate-300">
                  <strong className="text-sky-400">{step.note.strong}</strong>
                  {step.note.rest}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* Checklist */}
      <section className="mt-14">
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Checklist setup nhanh</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-700 bg-slate-900/40 p-5">
            <div className="mb-3 text-[11px] font-semibold uppercase tracking-wide text-slate-500">AWS (1 lần)</div>
            <ul className="space-y-3 text-sm text-slate-300">
              {OIDC_CHECKLIST_AWS.map((item) => (
                <li key={item.label} className="flex gap-2">
                  <input type="checkbox" className="mt-1 shrink-0 accent-sky-500" />
                  <label>
                    {item.label}
                    {item.hint ? (
                      <span className="mt-0.5 block text-xs text-slate-500">{item.hint}</span>
                    ) : null}
                  </label>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-slate-700 bg-slate-900/40 p-5">
            <div className="mb-3 text-[11px] font-semibold uppercase tracking-wide text-slate-500">GitHub Workflow</div>
            <ul className="space-y-3 text-sm text-slate-300">
              {OIDC_CHECKLIST_GITHUB.map((item) => (
                <li key={item.label} className="flex gap-2">
                  <input type="checkbox" className="mt-1 shrink-0 accent-sky-500" />
                  <label>
                    {item.label}
                    {item.hint ? (
                      <span className="mt-0.5 block text-xs text-slate-500">{item.hint}</span>
                    ) : null}
                  </label>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
