"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { DocsBreadcrumb } from "@/components/layout/DocsBreadcrumb";
import { breadcrumbHubAwsEksNlb } from "@/config/awsBreadcrumbs";

/* ================================================================
   TYPES
   ================================================================ */
type Mode = "before" | "after";

interface AZItem {
  id: string;
  icon: string;
  label: string;
  color: string;
  borderColor: string;
  note?: string;
  pulse?: "free" | "cost" | "";
  highlight?: boolean;
}

interface FlowV {
  from: string;
  to: string;
  type: "free" | "cost";
  costLabel?: string;
  label?: string;
}

/* ================================================================
   NAVIGATION
   ================================================================ */
const NAV_ITEMS = [
  { id: "intro", label: "Giới thiệu" },
  { id: "concepts", label: "Core Concepts" },
  { id: "uc1", label: "UC1: External Ingress" },
  { id: "uc2", label: "UC2: CoreDNS + TAR" },
  { id: "uc3", label: "UC3: gRPC / IP Mode" },
  { id: "uc4", label: "UC4: Topology Spread" },
  { id: "summary", label: "Tổng kết" },
];

/* ================================================================
   REUSABLE DIAGRAM: BaseAZDiagram
   ================================================================ */
function BaseAZDiagram({
  mode,
  externalClient,
  azData,
  title,
  subtitle,
  costSummary,
}: {
  mode: Mode;
  externalClient?: boolean;
  azData: {
    azA: AZItem[];
    azB: AZItem[];
    azC: AZItem[];
    crossFlows: {
      fromAz: "A" | "B" | "C";
      toAz: "A" | "B" | "C";
      fromItem: string;
      toItem: string;
      type: "free" | "cost";
      costLabel: string;
    }[];
  };
  title: string;
  subtitle: string;
  costSummary: { label: string; cost: string; type: "free" | "cost" }[];
}) {
  const azColors = {
    A: { bg: "rgba(59,130,246,0.16)", border: "#2563eb", text: "#1d4ed8", name: "AZ-a (us-east-1a)" },
    B: { bg: "rgba(139,92,246,0.16)", border: "#7c3aed", text: "#6d28d9", name: "AZ-b (us-east-1b)" },
    C: { bg: "rgba(16,185,129,0.16)", border: "#059669", text: "#047857", name: "AZ-c (us-east-1c)" },
  };

  const renderAZColumn = (
    azKey: "A" | "B" | "C",
    items: AZItem[]
  ) => {
    const c = azColors[azKey];
    return (
      <div className="az-column" style={{ background: c.bg }}>
        <div
          className="az-column-header"
          style={{ background: c.border, color: "#fff" }}
        >
          {c.name}
        </div>
        <div className="flex flex-col items-center gap-3 w-full mt-2">
          {items.map((item, idx) => (
            <div key={item.id} className="relative flex flex-col items-center w-full">
              {idx > 0 && (
                <div
                  className="conn-v w-[2.5px] h-6"
                  style={{
                    background:
                      item.color === "#22c55e" || item.highlight
                        ? `repeating-linear-gradient(to bottom, #059669 0, #059669 7px, transparent 7px, transparent 13px)`
                        : `repeating-linear-gradient(to bottom, #64748b 0, #64748b 7px, transparent 7px, transparent 13px)`,
                    opacity: 0.78,
                  }}
                />
              )}
              <div
                className={`comp-box ${item.pulse === "free" ? "pulse-free" : ""} ${item.pulse === "cost" ? "pulse-cost" : ""}`}
                style={{
                  background: `${item.color}15`,
                  borderColor: item.color,
                  color: item.color,
                  minWidth: "120px",
                  justifyContent: "center",
                }}
              >
                <span className="comp-icon">{item.icon}</span>
                <span className="text-xs text-slate-200 eks-diagram-label">{item.label}</span>
              </div>
              {item.note && (
                <span
                  className="text-[10px] mt-0.5 px-2 py-0.5 rounded-full"
                  style={{
                    background: `${item.color}15`,
                    color: item.color,
                  }}
                >
                  {item.note}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="diagram-container diagram-container--elevated p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="text-base font-bold text-slate-900">{title}</h4>
          <p className="text-xs text-slate-600 mt-0.5">{subtitle}</p>
        </div>
        <div className="flex gap-2">
          {costSummary.map((cs, i) => (
            <span
              key={i}
              className={`cost-badge ${cs.type === "free" ? "cost-free" : "cost-charge"}`}
            >
              {cs.label}: {cs.cost}
            </span>
          ))}
        </div>
      </div>

      <div className="relative">
        {/* External Client indicator */}
        {externalClient && (
          <div className="flex justify-center mb-3">
            <div
              className="comp-box"
              style={{
                background: "rgba(251,191,36,0.1)",
                borderColor: "#fbbf24",
                color: "#fbbf24",
              }}
            >
              <span className="comp-icon">🌐</span>
              <span className="text-xs text-slate-200 eks-diagram-label">Internet Client</span>
            </div>
            <div
              className="conn-v h-6 ml-14"
              style={{
                background: `repeating-linear-gradient(to bottom, #d97706 0, #d97706 7px, transparent 7px, transparent 13px)`,
                opacity: 0.88,
              }}
            />
          </div>
        )}

        <div className="grid grid-cols-3 gap-5">
          {renderAZColumn("A", azData.azA)}
          {renderAZColumn("B", azData.azB)}
          {renderAZColumn("C", azData.azC)}
        </div>

        {/* Cross-AZ flow indicators */}
        {mode === "before" && azData.crossFlows.length > 0 && (
          <div className="flex justify-center gap-4 mt-4 flex-wrap">
            {azData.crossFlows.map((f, i) => (
              <div
                key={i}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  f.type === "cost" ? "bg-red-500/10 text-red-400" : "bg-green-500/10 text-green-400"
                }`}
              >
                <span className="text-slate-600">
                  AZ-{f.fromAz} ({f.fromItem})
                </span>
                <span className="text-lg">{f.type === "cost" ? "→💰" : "→✅"}</span>
                <span className="text-slate-600">
                  AZ-{f.toAz} ({f.toItem})
                </span>
                <span
                  className={`cost-badge ml-1 ${f.type === "cost" ? "cost-charge" : "cost-free"}`}
                >
                  {f.costLabel}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Optimized indicator */}
        {mode === "after" && (
          <div className="flex justify-center mt-4">
            <div className="flex items-center gap-3 px-5 py-2.5 rounded-xl bg-green-500/10 border border-green-500/20">
              <span className="text-green-400 text-lg">✅</span>
              <span className="text-green-400 text-sm font-semibold">
                Tất cả traffic giữ trong cùng AZ — Không phát sinh chi phí Cross-AZ!
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ================================================================
   CODE BLOCK COMPONENT
   ================================================================ */
function CodeBlock({
  filename,
  children,
}: {
  filename: string;
  children: string;
}) {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(children.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const highlightYaml = (code: string) => {
    return code.split("\n").map((line, i) => {
      let highlighted = line
        .replace(/(#.*)$/gm, '<span class="comment">$1</span>')
        .replace(/^(\s*)([\w-]+)(:)/gm, '$1<span class="key">$2</span>$3')
        .replace(/(service\.beta\.kubernetes\.io\/[\w-]+)/g, '<span class="annotation">$1</span>')
        .replace(/"([^"]+)"/g, '<span class="value">"$1"</span>')
        // Do not match `app` — it breaks values like `my-app`. Keys already use `key` spans above.
        .replace(
          /\b(apiVersion|kind|metadata|name|namespace|spec|type|selector|matchLabels|ports|port|targetPort|protocol|annotations|containers|image|replicas|template|labels|topologySpreadConstraints|maxSkew|topologyKey|whenUnsatisfiable|externalTrafficPolicy|internalTrafficPolicy|resources|limits|requests|cpu|memory|volumeMounts|volumes)\b/g,
          '<span class="attr">$1</span>',
        );

      return (
        <div key={i} dangerouslySetInnerHTML={{ __html: highlighted || "&nbsp;" }} />
      );
    });
  };

  return (
    <div className="code-block my-4">
      <div className="code-header">
        <span className="text-xs text-slate-400 font-mono">{filename}</span>
        <button
          onClick={copyCode}
          className="text-xs px-3 py-1 rounded-md bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <div className="code-content">
        <pre className="whitespace-pre">{highlightYaml(children)}</pre>
      </div>
    </div>
  );
}

/* ================================================================
   USE CASE DATA
   ================================================================ */

const UC1_BEFORE = {
  azA: [
    { id: "target-a", icon: "🖥️", label: "Node + Pod", color: "#06b6d4" },
  ],
  azB: [
    { id: "nlb-b", icon: "⚖️", label: "NLB Node", color: "#f59e0b" },
    { id: "target-b", icon: "🖥️", label: "Node + Pod", color: "#06b6d4" },
  ],
  azC: [],
  crossFlows: [
    { fromAz: "A" as const, toAz: "B" as const, fromItem: "Client", toItem: "NLB", type: "cost" as const, costLabel: "$0.02/GB" },
    { fromAz: "B" as const, toAz: "A" as const, fromItem: "NLB", toItem: "Target", type: "cost" as const, costLabel: "$0.02/GB" },
  ],
};

const UC1_AFTER = {
  azA: [
    { id: "nlb-a", icon: "⚖️", label: "NLB Node", color: "#f59e0b" },
    { id: "target-a", icon: "🖥️", label: "Node + Pod", color: "#06b6d4", pulse: "free", highlight: true, note: "externalTrafficPolicy: Local" },
  ],
  azB: [
    { id: "nlb-b", icon: "⚖️", label: "NLB Node", color: "#f59e0b" },
    { id: "target-b", icon: "🖥️", label: "Node + Pod", color: "#06b6d4" },
  ],
  azC: [
    { id: "nlb-c", icon: "⚖️", label: "NLB Node", color: "#f59e0b" },
    { id: "target-c", icon: "🖥️", label: "Node + Pod", color: "#06b6d4" },
  ],
  crossFlows: [],
};

const UC2_BEFORE = {
  azA: [
    { id: "pod-a", icon: "📦", label: "App Pod", color: "#06b6d4" },
    { id: "target-a", icon: "🖥️", label: "Target Pod", color: "#06b6d4" },
  ],
  azB: [
    { id: "coredns-b", icon: "🔍", label: "CoreDNS Pod", color: "#8b5cf6", pulse: "cost" },
    { id: "nlb-b", icon: "⚖️", label: "Internal NLB", color: "#f59e0b", pulse: "cost" },
  ],
  azC: [
    { id: "target-c", icon: "🖥️", label: "Target Pod", color: "#06b6d4", pulse: "cost" },
  ],
  crossFlows: [
    { fromAz: "A" as const, toAz: "B" as const, fromItem: "Pod", toItem: "CoreDNS", type: "cost" as const, costLabel: "$0.02/GB" },
    { fromAz: "B" as const, toAz: "C" as const, fromItem: "NLB", toItem: "Target", type: "cost" as const, costLabel: "$0.02/GB" },
  ],
};

const UC2_AFTER = {
  azA: [
    { id: "coredns-a", icon: "🔍", label: "CoreDNS Pod", color: "#8b5cf6", pulse: "free", note: "internalTrafficPolicy: Local" },
    { id: "pod-a", icon: "📦", label: "App Pod", color: "#06b6d4" },
    { id: "nlb-a", icon: "⚖️", label: "Internal NLB", color: "#f59e0b", pulse: "free", note: "Zonal Affinity" },
    { id: "target-a", icon: "🖥️", label: "Target Pod", color: "#06b6d4", pulse: "free", note: "Topology-Aware Routing" },
  ],
  azB: [
    { id: "coredns-b", icon: "🔍", label: "CoreDNS Pod", color: "#8b5cf6", pulse: "free" },
    { id: "pod-b", icon: "📦", label: "App Pod", color: "#06b6d4" },
    { id: "nlb-b", icon: "⚖️", label: "Internal NLB", color: "#f59e0b", pulse: "free" },
    { id: "target-b", icon: "🖥️", label: "Target Pod", color: "#06b6d4", pulse: "free" },
  ],
  azC: [
    { id: "coredns-c", icon: "🔍", label: "CoreDNS Pod", color: "#8b5cf6", pulse: "free" },
    { id: "pod-c", icon: "📦", label: "App Pod", color: "#06b6d4" },
    { id: "nlb-c", icon: "⚖️", label: "Internal NLB", color: "#f59e0b", pulse: "free" },
    { id: "target-c", icon: "🖥️", label: "Target Pod", color: "#06b6d4", pulse: "free" },
  ],
  crossFlows: [],
};

const UC3_BEFORE = {
  azA: [
    { id: "pod-a", icon: "📦", label: "gRPC Pod", color: "#06b6d4" },
    { id: "nodeport-a", icon: "🖥️", label: "Node (NodePort)", color: "#f59e0b" },
  ],
  azB: [
    { id: "nlb-b", icon: "⚖️", label: "NLB (Instance)", color: "#f59e0b", pulse: "cost" },
    { id: "nodeport-b", icon: "🖥️", label: "Node (NodePort)", color: "#f59e0b" },
    { id: "pod-b", icon: "📦", label: "gRPC Pod", color: "#06b6d4", pulse: "cost" },
  ],
  azC: [],
  crossFlows: [
    { fromAz: "B" as const, toAz: "B" as const, fromItem: "NLB", toItem: "NodePort→kube-proxy→Pod", type: "cost" as const, costLabel: "Extra hop" },
  ],
};

const UC3_AFTER = {
  azA: [
    { id: "nlb-a", icon: "⚖️", label: "NLB (IP Mode)", color: "#f59e0b", pulse: "free", note: "nlb-target-type: ip" },
    { id: "pod-a", icon: "📦", label: "gRPC Pod", color: "#06b6d4", pulse: "free", note: "Direct to Pod IP" },
  ],
  azB: [
    { id: "nlb-b", icon: "⚖️", label: "NLB (IP Mode)", color: "#f59e0b", pulse: "free" },
    { id: "pod-b", icon: "📦", label: "gRPC Pod", color: "#06b6d4", pulse: "free" },
  ],
  azC: [
    { id: "nlb-c", icon: "⚖️", label: "NLB (IP Mode)", color: "#f59e0b", pulse: "free" },
    { id: "pod-c", icon: "📦", label: "gRPC Pod", color: "#06b6d4", pulse: "free" },
  ],
  crossFlows: [],
};

const UC4_BEFORE = {
  azA: [
    { id: "pod-a1", icon: "📦", label: "Pod 1", color: "#06b6d4" },
    { id: "pod-a2", icon: "📦", label: "Pod 2", color: "#06b6d4" },
    { id: "pod-a3", icon: "📦", label: "Pod 3", color: "#06b6d4" },
    { id: "pod-a4", icon: "📦", label: "Pod 4", color: "#06b6d4" },
    { id: "pod-a5", icon: "📦", label: "Pod 5", color: "#06b6d4", pulse: "cost" },
    { id: "nlb-a", icon: "⚖️", label: "NLB", color: "#f59e0b", pulse: "cost" },
  ],
  azB: [
    { id: "pod-b1", icon: "📦", label: "Pod 1", color: "#06b6d4" },
    { id: "nlb-b", icon: "⚖️", label: "NLB", color: "#f59e0b" },
  ],
  azC: [
    { id: "pod-c1", icon: "📦", label: "Pod 1", color: "#06b6d4" },
    { id: "pod-c2", icon: "📦", label: "Pod 2", color: "#06b6d4", pulse: "cost" },
    { id: "nlb-c", icon: "⚖️", label: "NLB", color: "#f59e0b" },
  ],
  crossFlows: [
    { fromAz: "A" as const, toAz: "B" as const, fromItem: "NLB", toItem: "Pod", type: "cost" as const, costLabel: "$0.02/GB" },
    { fromAz: "A" as const, toAz: "C" as const, fromItem: "NLB", toItem: "Pod", type: "cost" as const, costLabel: "$0.02/GB" },
  ],
};

const UC4_AFTER = {
  azA: [
    { id: "pod-a1", icon: "📦", label: "Pod 1", color: "#06b6d4" },
    { id: "pod-a2", icon: "📦", label: "Pod 2", color: "#06b6d4" },
    { id: "pod-a3", icon: "📦", label: "Pod 3", color: "#06b6d4", pulse: "free" },
    { id: "nlb-a", icon: "⚖️", label: "NLB", color: "#f59e0b", pulse: "free" },
  ],
  azB: [
    { id: "pod-b1", icon: "📦", label: "Pod 1", color: "#06b6d4" },
    { id: "pod-b2", icon: "📦", label: "Pod 2", color: "#06b6d4" },
    { id: "pod-b3", icon: "📦", label: "Pod 3", color: "#06b6d4", pulse: "free" },
    { id: "nlb-b", icon: "⚖️", label: "NLB", color: "#f59e0b", pulse: "free" },
  ],
  azC: [
    { id: "pod-c1", icon: "📦", label: "Pod 1", color: "#06b6d4" },
    { id: "pod-c2", icon: "📦", label: "Pod 2", color: "#06b6d4" },
    { id: "pod-c3", icon: "📦", label: "Pod 3", color: "#06b6d4", pulse: "free" },
    { id: "nlb-c", icon: "⚖️", label: "NLB", color: "#f59e0b", pulse: "free" },
  ],
  crossFlows: [],
};

/* ================================================================
   FLOW ANIMATION DIAGRAM (Detailed visual with SVG paths)
   ================================================================ */
function FlowDiagram({
  mode,
  useCase,
}: {
  mode: Mode;
  useCase: 1 | 2 | 3 | 4;
}) {
  // Animated flow lines using CSS
  return (
    <div className="my-6 relative">
      <div className="diagram-container diagram-container--elevated p-7 lg:p-8">
        {/* Use case specific detailed diagram */}
        {useCase === 1 && <UC1FlowDiagram mode={mode} />}
        {useCase === 2 && <UC2FlowDiagram mode={mode} />}
        {useCase === 3 && <UC3FlowDiagram mode={mode} />}
        {useCase === 4 && <UC4FlowDiagram mode={mode} />}
      </div>
    </div>
  );
}

/* ---------- UC1 Flow: Internet → NLB → EKS ---------- */
function UC1FlowDiagram({ mode }: { mode: Mode }) {
  return (
    <div className="space-y-4">
      <div className="text-center mb-2">
        <span className="text-xs px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 font-semibold">
          Internet Client → NLB → EKS Pods
        </span>
      </div>

      {/* Main diagram grid */}
      <div className="grid grid-cols-3 gap-6 relative">
        {/* AZ A */}
        <div
          className="rounded-xl p-5 space-y-3"
          style={{ background: "rgba(59,130,246,0.14)", border: "1px solid rgba(37,99,235,0.45)" }}
        >
          <div className="text-center font-bold text-xs text-blue-700 bg-blue-500/20 py-2 rounded-lg">AZ-a</div>
          <div className="flex flex-col items-center gap-2">
            <CompBox icon="⚖️" label="NLB Node" color="#f59e0b" pulse={mode === "after" ? "free" : ""} />
            <VertFlow type={mode === "after" ? "free" : "cost"} />
            <CompBox icon="🖥️" label="Worker Node" color="#64748b" />
            <VertFlow type={mode === "after" ? "free" : "cost"} />
            <CompBox icon="📦" label="App Pod" color="#06b6d4" pulse={mode === "after" ? "free" : ""} note={mode === "after" ? "Local" : ""} />
          </div>
        </div>

        {/* AZ B */}
        <div
          className="rounded-xl p-5 space-y-3"
          style={{ background: "rgba(139,92,246,0.14)", border: "1px solid rgba(124,58,237,0.45)" }}
        >
          <div className="text-center font-bold text-xs text-violet-800 bg-violet-500/20 py-2 rounded-lg">AZ-b</div>
          <div className="flex flex-col items-center gap-2">
            <CompBox icon="⚖️" label="NLB Node" color="#f59e0b" pulse={mode === "before" ? "cost" : "free"} />
            <VertFlow type={mode === "before" ? "cost" : "free"} />
            <CompBox icon="🖥️" label="Worker Node" color="#64748b" />
            <VertFlow type={mode === "before" ? "cost" : "free"} />
            <CompBox icon="📦" label="App Pod" color="#06b6d4" />
          </div>
        </div>

        {/* AZ C */}
        <div
          className="rounded-xl p-5 space-y-3"
          style={{ background: "rgba(16,185,129,0.14)", border: "1px solid rgba(5,150,105,0.45)" }}
        >
          <div className="text-center font-bold text-xs text-emerald-800 bg-emerald-500/20 py-2 rounded-lg">AZ-c</div>
          <div className="flex flex-col items-center gap-2">
            <CompBox icon="⚖️" label="NLB Node" color="#f59e0b" pulse={mode === "after" ? "free" : ""} />
            <VertFlow type={mode === "after" ? "free" : "free"} />
            <CompBox icon="🖥️" label="Worker Node" color="#64748b" />
            <VertFlow type={mode === "after" ? "free" : "free"} />
            <CompBox icon="📦" label="App Pod" color="#06b6d4" />
          </div>
        </div>
      </div>

      {/* Flow description */}
      {mode === "before" ? (
        <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4 mt-4 space-y-2">
          <div className="flex items-center gap-2 text-red-400 font-bold text-sm">
            <span>⚠️</span> Before Optimization — Chi phí cao
          </div>
          <div className="text-xs text-slate-400 space-y-1.5">
            <p><span className="text-red-400 font-semibold">1.</span> Client từ Internet → Route 53 trả NLB IP ngẫu nhiên (có thể khác AZ với target)</p>
            <p><span className="text-red-400 font-semibold">2.</span> NLB nhận traffic ở AZ-b → forward đến Target Node ở AZ-a (cross-zone!)</p>
            <p><span className="text-red-400 font-semibold">3.</span> Cross-zone load balancing BẬT → traffic phân tán đều sang các AZ khác</p>
            <div className="flex gap-3 mt-2">
              <span className="cost-badge cost-charge">Client→NLB: $0.02/GB</span>
              <span className="cost-badge cost-charge">NLB→Target: $0.02/GB</span>
              <span className="cost-badge cost-charge">Tổng: $0.04/GB</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-4 mt-4 space-y-2">
          <div className="flex items-center gap-2 text-green-400 font-bold text-sm">
            <span>✅</span> After Optimization — Tiết kiệm tối đa
          </div>
          <div className="text-xs text-slate-400 space-y-1.5">
            <p><span className="text-green-400 font-semibold">1.</span> Zonal Affinity = 100% → Client luôn được route đến NLB gần nhất</p>
            <p><span className="text-green-400 font-semibold">2.</span> <code className="bg-white/5 px-1 rounded">externalTrafficPolicy: Local</code> → Pod CHỈ chạy trên node nhận traffic trực tiếp</p>
            <p><span className="text-green-400 font-semibold">3.</span> Cross-zone load balancing TẮT → không có traffic cross-AZ</p>
            <div className="flex gap-3 mt-2">
              <span className="cost-badge cost-free">Client→NLB: $0.00</span>
              <span className="cost-badge cost-free">NLB→Pod (Local): $0.00</span>
              <span className="cost-badge cost-free">Tổng: $0.00/GB 🎉</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- UC2 Flow: CoreDNS + Topology-Aware Routing ---------- */
function UC2FlowDiagram({ mode }: { mode: Mode }) {
  return (
    <div className="space-y-4">
      <div className="text-center mb-2">
        <span className="text-xs px-3 py-1 rounded-full bg-violet-500/10 text-violet-400 font-semibold">
          Pod → CoreDNS → NLB (Internal) → Target Pod
        </span>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {(["a", "b", "c"] as const).map((az) => {
          const azColors = {
            a: { bg: "rgba(59,130,246,0.14)", border: "rgba(37,99,235,0.45)", label: "AZ-a", text: "#1d4ed8" },
            b: { bg: "rgba(139,92,246,0.14)", border: "rgba(124,58,237,0.45)", label: "AZ-b", text: "#6d28d9" },
            c: { bg: "rgba(16,185,129,0.14)", border: "rgba(5,150,105,0.45)", label: "AZ-c", text: "#047857" },
          };
          const c = azColors[az];
          const isProblemAz = mode === "before" && az === "b";

          return (
            <div key={az} className="rounded-xl p-4 space-y-2" style={{ background: c.bg, border: `1px solid ${c.border}` }}>
              <div className="text-center font-bold text-xs py-2 rounded-lg" style={{ color: c.text, background: `${c.text}18` }}>{c.label}</div>
              <div className="flex flex-col items-center gap-2">
                <CompBox icon="📦" label="App Pod" color="#06b6d4" pulse={(mode === "after" || az !== "a") ? (mode === "after" ? "free" : "") : ""} />
                <VertFlow type={mode === "after" ? "free" : (az === "a" ? "cost" : "free")} />
                <CompBox icon="🔍" label="CoreDNS" color="#8b5cf6" pulse={mode === "after" ? "free" : (isProblemAz ? "cost" : "")} note={mode === "after" ? "internalTrafficPolicy: Local" : ""} />
                <VertFlow type={mode === "after" ? "free" : (isProblemAz ? "cost" : "free")} />
                <CompBox icon="⚖️" label="NLB (Internal)" color="#f59e0b" pulse={mode === "after" ? "free" : (isProblemAz ? "cost" : "")} note={mode === "after" ? "Zonal Affinity" : ""} />
                <VertFlow type={mode === "after" ? "free" : (isProblemAz ? "cost" : "free")} />
                <CompBox icon="🖥️" label="Target Pod" color="#06b6d4" pulse={mode === "after" ? "free" : (az === "c" ? "cost" : "")} note={mode === "after" ? "TAR: same-zone" : ""} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Before/After explanation */}
      {mode === "before" ? (
        <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4 mt-4 space-y-2">
          <div className="flex items-center gap-2 text-red-400 font-bold text-sm">
            <span>⚠️</span> Before — CoreDNS gây cross-AZ &ldquo;đôi&rdquo;
          </div>
          <div className="text-xs text-slate-400 space-y-1.5">
            <p><span className="text-red-400 font-semibold">1.</span> App Pod (AZ-a) gọi CoreDNS → kube-proxy chọn ngẫu nhiên CoreDNS Pod → có thể sang AZ-b!</p>
            <p><span className="text-red-400 font-semibold">2.</span> CoreDNS (AZ-b) resolve Service DNS → trả NLB IP → có thể ở AZ-c!</p>
            <p><span className="text-red-400 font-semibold">3.</span> NLB (AZ-b) forward đến Target Pod → có thể cross-zone sang AZ-c</p>
            <p><span className="text-red-400 font-semibold">→</span> Nhiều lần cross-zone trong 1 request: Pod→CoreDNS + CoreDNS→NLB + NLB→Target = <strong className="text-red-400">tối đa $0.06/GB!</strong></p>
            <div className="flex gap-3 mt-2 flex-wrap">
              <span className="cost-badge cost-charge">Pod→CoreDNS: $0.02</span>
              <span className="cost-badge cost-charge">CoreDNS→NLB: $0.02</span>
              <span className="cost-badge cost-charge">NLB→Target: $0.02</span>
              <span className="cost-badge cost-charge">TỔNG: $0.06/GB</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-4 mt-4 space-y-2">
          <div className="flex items-center gap-2 text-green-400 font-bold text-sm">
            <span>✅</span> After — 3 layer optimization, $0 cross-AZ
          </div>
          <div className="text-xs text-slate-400 space-y-1.5">
            <p><span className="text-green-400 font-semibold">Layer 1:</span> <code className="bg-white/5 px-1 rounded">internalTrafficPolicy: Local</code> trên CoreDNS Service → Pod chỉ gọi CoreDNS cùng AZ</p>
            <p><span className="text-green-400 font-semibold">Layer 2:</span> <code className="bg-white/5 px-1 rounded">service.kubernetes.io/topology-aware-hints: auto</code> → CoreDNS trả IP endpoint cùng zone</p>
            <p><span className="text-green-400 font-semibold">Layer 3:</span> NLB <code className="bg-white/5 px-1 rounded">Zonal Affinity 100%</code> + Cross-zone LB DISABLED</p>
            <div className="flex gap-3 mt-2 flex-wrap">
              <span className="cost-badge cost-free">Pod→CoreDNS: $0</span>
              <span className="cost-badge cost-free">DNS→NLB: $0</span>
              <span className="cost-badge cost-free">NLB→Target: $0</span>
              <span className="cost-badge cost-free">TỔNG: $0.00/GB 🎉</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- UC3 Flow: IP Mode vs Instance Mode ---------- */
function UC3FlowDiagram({ mode }: { mode: Mode }) {
  return (
    <div className="space-y-4">
      <div className="text-center mb-2">
        <span className="text-xs px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 font-semibold">
          gRPC / TCP Workloads: Instance Mode vs IP Mode
        </span>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Before: Instance Mode */}
        <div className="rounded-xl p-5" style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(220,38,38,0.35)" }}>
          <div className="text-center font-bold text-xs text-red-700 bg-red-500/15 py-2 rounded-lg mb-3">
            {mode === "before" ? "❌ Instance Mode (hiện tại)" : "Instance Mode (trước)"}
          </div>
          <div className="flex flex-col items-center gap-2.5">
            <CompBox icon="⚖️" label="NLB" color="#f59e0b" />
            <VertFlow type="cost" />
            <CompBox icon="🖥️" label="Node NodePort :30080" color="#64748b" />
            <VertFlow type="cost" />
            <CompBox icon="🔀" label="kube-proxy iptables" color="#f97316" />
            <VertFlow type="cost" />
            <CompBox icon="📦" label="gRPC Pod (có thể khác AZ)" color="#06b6d4" pulse="cost" />
          </div>
          <div className="mt-3 text-center">
            <span className="text-[10px] text-red-400">3 hops → latency cao + cross-zone risk</span>
          </div>
        </div>

        {/* After: IP Mode */}
        <div className="rounded-xl p-5" style={{ background: "rgba(34,197,94,0.08)", border: "1px solid rgba(5,150,105,0.4)" }}>
          <div className="text-center font-bold text-xs text-emerald-800 bg-emerald-500/15 py-2 rounded-lg mb-3">
            {mode === "after" ? "✅ IP Mode (đã tối ưu)" : "IP Mode (đề xuất)"}
          </div>
          <div className="flex flex-col items-center gap-2.5">
            <CompBox icon="⚖️" label="NLB (IP Target)" color="#f59e0b" pulse="free" note="nlb-target-type: ip" />
            <VertFlow type="free" />
            <CompBox icon="📦" label="gRPC Pod (trực tiếp)" color="#06b6d4" pulse="free" note="AWS VPC CNI" />
          </div>
          <div className="mt-3 text-center">
            <span className="text-[10px] text-green-400">1 hop → latency thấp + direct connection</span>
          </div>
        </div>
      </div>

      {mode === "before" ? (
        <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4 mt-2">
          <div className="text-xs text-slate-400 space-y-1.5">
            <p><span className="text-red-400 font-semibold">Vấn đề Instance Mode:</span> NLB target là Node IP (NodePort). Khi NLB nhận traffic, nó forward đến Node → kube-proxy (iptables) route đến Pod. Nếu Pod không chạy trên node đó → thêm 1 lần cross-zone.</p>
            <p>Trong EKS, Cluster Autoscaler có thể schedule Pod sang node khác AZ bất kỳ → cross-zone xảy ra rất thường xuyên.</p>
          </div>
        </div>
      ) : (
        <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-4 mt-2">
          <div className="text-xs text-slate-400 space-y-1.5">
            <p><span className="text-green-400 font-semibold">Lợi ích IP Mode:</span> NLB target trực tiếp Pod IP (qua AWS VPC CNI). Bỏ qua hoàn toàn NodePort + kube-proxy. Cần Security Group trực tiếp trên Pod (trough <code className="bg-white/5 px-1 rounded">SecurityGroupPolicy</code>).</p>
            <p><span className="text-green-400 font-semibold">Yêu cầu:</span> AWS VPC CNI (mặc định trong EKS), không dùng calico/d Canal cho IP target mode.</p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- UC4 Flow: Topology Spread ---------- */
function UC4FlowDiagram({ mode }: { mode: Mode }) {
  return (
    <div className="space-y-4">
      <div className="text-center mb-2">
        <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-semibold">
          Pod Distribution: Skewed vs Balanced
        </span>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {(["a", "b", "c"] as const).map((az) => {
          const azColors = {
            a: { bg: "rgba(59,130,246,0.14)", border: "rgba(37,99,235,0.45)", label: "AZ-a", text: "#1d4ed8" },
            b: { bg: "rgba(139,92,246,0.14)", border: "rgba(124,58,237,0.45)", label: "AZ-b", text: "#6d28d9" },
            c: { bg: "rgba(16,185,129,0.14)", border: "rgba(5,150,105,0.45)", label: "AZ-c", text: "#047857" },
          };
          const c = azColors[az];

          const beforePods = { a: 5, b: 1, c: 2 };
          const afterPods = { a: 3, b: 3, c: 3 };
          const pods = mode === "before" ? beforePods[az] : afterPods[az];

          return (
            <div key={az} className="rounded-xl p-4 space-y-2" style={{ background: c.bg, border: `1px solid ${c.border}` }}>
              <div className="text-center font-bold text-xs py-2 rounded-lg" style={{ color: c.text, background: `${c.text}18` }}>
                {c.label} ({pods} pods)
              </div>
              <div className="flex flex-col items-center gap-2">
                <CompBox icon="⚖️" label="NLB" color="#f59e0b" pulse={mode === "after" ? "free" : (pods > 3 ? "cost" : "")} />
                <VertFlow type={mode === "after" ? "free" : (pods > 3 ? "cost" : "free")} />
                <div className="grid grid-cols-3 gap-1.5">
                  {Array.from({ length: pods }).map((_, i) => (
                    <CompBox key={i} icon="📦" label="" color="#06b6d4" pulse={mode === "after" ? "free" : (pods > 3 ? "cost" : "free")} compact />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {mode === "before" ? (
        <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4 mt-2">
          <div className="text-xs text-slate-400 space-y-1.5">
            <p><span className="text-red-400 font-semibold">Vấn đề:</span> Pods phân bổ không đều (5-1-2). AZ-a quá tải, AZ-b thiếu pod. NLB ở AZ-a phải cross-zone forward sang AZ-b, AZ-c → phí $0.02-0.04/GB cho mỗi request.</p>
            <p><span className="text-red-400 font-semibold">Nguyên nhân:</span> Default scheduler không cân bằng theo zone. Cluster Autoscaler chỉ scale nodes, không phân bổ pod đều.</p>
          </div>
        </div>
      ) : (
        <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-4 mt-2">
          <div className="text-xs text-slate-400 space-y-1.5">
            <p><span className="text-green-400 font-semibold">Giải pháp:</span> <code className="bg-white/5 px-1 rounded">topologySpreadConstraints</code> đảm bảo <code className="bg-white/5 px-1 rounded">maxSkew: 1</code> → mỗi AZ chênh lệch tối đa 1 pod. Kết quả: 3-3-3 đều nhau.</p>
            <p><span className="text-green-400 font-semibold">Kết hợp:</span> Với zonal affinity + cross-zone LB disabled → traffic luôn xử lý trong cùng AZ → $0 cross-zone cost.</p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================================================================
   SMALL COMPONENTS
   ================================================================ */
function CompBox({
  icon,
  label,
  color,
  pulse,
  note,
  compact,
}: {
  icon: string;
  label: string;
  color: string;
  pulse?: "free" | "cost" | "";
  note?: string;
  compact?: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <div
        className={`comp-box ${pulse === "free" ? "pulse-free" : ""} ${pulse === "cost" ? "pulse-cost" : ""}`}
        style={{
          background: `${color}18`,
          borderColor: color,
          color: color,
          minWidth: compact ? "40px" : "132px",
          padding: compact ? "5px 7px" : "10px 16px",
          fontSize: compact ? "11px" : "13px",
        }}
      >
        <span className="comp-icon" style={{ fontSize: compact ? "13px" : "18px" }}>{icon}</span>
        {label && (
          <span
            className="text-slate-200 eks-diagram-label"
            style={{ fontSize: compact ? "9px" : "13px" }}
          >
            {label}
          </span>
        )}
      </div>
      {note && !compact && (
        <span className="text-[9px] px-1.5 py-0.5 rounded-full whitespace-nowrap" style={{ background: `${color}15`, color: color }}>
          {note}
        </span>
      )}
    </div>
  );
}

function VertFlow({ type }: { type: "free" | "cost" }) {
  return (
    <div className="relative h-7 w-full flex justify-center">
      <div
        className={`conn-v h-full w-[2.5px] ${type === "free" ? "conn-free" : "conn-cost"}`}
        style={{ left: "50%", transform: "translateX(-50%)" }}
      />
      <div
        className={`absolute ${type === "free" ? "v-dot-free" : "v-dot-cost"}`}
        style={{ left: "calc(50% - 4.5px)" }}
      />
    </div>
  );
}

/* ================================================================
   YAML CODE FOR EACH USE CASE
   ================================================================ */
const UC1_YAML = `# UC1: External Ingress via NLB — Tối ưu với Zonal Affinity + externalTrafficPolicy: Local
apiVersion: v1
kind: Service
metadata:
  name: my-app-nlb
  namespace: default
  annotations:
    # NLB type (sử dụng AWS Load Balancer Controller v2)
    service.beta.kubernetes.io/aws-load-balancer-type: "external"
    # TẮT cross-zone load balancing → tránh phí cross-AZ
    service.beta.kubernetes.io/aws-load-balancer-cross-zone-load-balancing-enabled: "false"
    # Internet-facing (hoặc "internal" cho internal service)
    service.beta.kubernetes.io/aws-load-balancer-scheme: "internet-facing"
    # Instance target type (mặc định)
    service.beta.kubernetes.io/aws-load-balancer-nlb-target-type: "instance"
spec:
  type: LoadBalancer
  externalTrafficPolicy: Local
  selector:
    app: my-app
  ports:
    - port: 80
      targetPort: 8080
      protocol: TCP`;

const UC2_COREDNS_YAML = `# UC2 Layer 1: CoreDNS Service — internalTrafficPolicy: Local
# File: /etc/kubernetes/manifests/coredns.yaml (hoặc qua kube-system ConfigMap)
apiVersion: v1
kind: Service
metadata:
  name: kube-dns
  namespace: kube-system
spec:
  # KEY: Pod chỉ gọi CoreDNS trên cùng Node/AZ
  # → Loại bỏ cross-AZ hop Pod → CoreDNS
  internalTrafficPolicy: Local
  selector:
    k8s-app: kube-dns
  ports:
    - name: dns
      port: 53
      protocol: UDP
      targetPort: 53
    - name: dns-tcp
      port: 53
      protocol: TCP
      targetPort: 53`;

const UC2_NLB_YAML = `# UC2 Layer 2+3: Internal NLB Service với Topology-Aware + Zonal Affinity
apiVersion: v1
kind: Service
metadata:
  name: my-internal-svc
  namespace: default
  annotations:
    # NLB internal — chỉ dùng trong VPC
    service.beta.kubernetes.io/aws-load-balancer-type: "external"
    service.beta.kubernetes.io/aws-load-balancer-scheme: "internal"
    service.beta.kubernetes.io/aws-load-balancer-nlb-target-type: "ip"
    # TẮT cross-zone → traffic chỉ đi trong cùng AZ
    service.beta.kubernetes.io/aws-load-balancer-cross-zone-load-balancing-enabled: "false"
  labels:
    # Bật Topology-Aware Hints (cần kube-proxy --topology-aware-hints=true)
    service.kubernetes.io/topology-aware-hints: "auto"
spec:
  type: LoadBalancer
  # KEY: internalTrafficPolicy: Local
  # → NLB target chỉ là Pod trên node cùng AZ với NLB
  internalTrafficPolicy: Local
  selector:
    app: my-app
  ports:
    - port: 80
      targetPort: 8080
      protocol: TCP`;

const UC3_YAML = `# UC3: gRPC/TCP với IP Mode — Bỏ qua kube-proxy
apiVersion: v1
kind: Service
metadata:
  name: grpc-service
  namespace: default
  annotations:
    service.beta.kubernetes.io/aws-load-balancer-type: "external"
    service.beta.kubernetes.io/aws-load-balancer-scheme: "internal"
    # KEY: IP target type → NLB target trực tiếp Pod IP
    # → Không qua NodePort + kube-proxy
    service.beta.kubernetes.io/aws-load-balancer-nlb-target-type: "ip"
    # TẮT cross-zone
    service.beta.kubernetes.io/aws-load-balancer-cross-zone-load-balancing-enabled: "false"
    # Health check config cho gRPC
    service.beta.kubernetes.io/aws-load-balancer-healthcheck-protocol: "TCP"
    service.beta.kubernetes.io/aws-load-balancer-healthcheck-port: "50051"
spec:
  type: LoadBalancer
  # KEY: Local → target Pod trên node cùng AZ với NLB node
  externalTrafficPolicy: Local
  selector:
    app: grpc-app
  ports:
    - port: 443
      targetPort: 50051
      protocol: TCP
---
# SecurityGroupPolicy — Gán SG trực tiếp cho Pod (yêu cầu cho IP mode)
apiVersion: v1
kind: Service
metadata:
  name: grpc-sg-policy
  annotations:
    service.beta.kubernetes.io/aws-load-balancer-security-groups: "sg-12345678"
---
# Yêu cầu: Cài AWS VPC CNI với prefix delegation enabled
# kubectl set env daemonset aws-node -n kube-system \
#   ENABLE_PREFIX_DELEGATION=true`;

const UC4_YAML = `# UC4: Topology Spread Constraints — Phân bổ Pod đều trên các AZ
apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-app
  namespace: default
spec:
  replicas: 9  # Nhiều replica để thấy rõ hiệu quả
  selector:
    matchLabels:
      app: my-app
  template:
    metadata:
      labels:
        app: my-app
    spec:
      # KEY: topologySpreadConstraints đảm bảo mỗi AZ chênh lệch tối đa 1 pod
      topologySpreadConstraints:
        - maxSkew: 1                          # Chênh lệch tối đa giữa các AZ
          topologyKey: topology.kubernetes.io/zone  # Phân bổ theo AZ
          whenUnsatisfiable: DoNotSchedule     # Không schedule nếu vi phạm
          labelSelector:
            matchLabels:
              app: my-app
        # (Tùy chọn) Cũng cân bằng theo Node
        - maxSkew: 1
          topologyKey: kubernetes.io/hostname
          whenUnsatisfiable: ScheduleAnyway    # Node spread là "soft" constraint
          labelSelector:
            matchLabels:
              app: my-app
      containers:
        - name: my-app
          image: my-app:latest
          ports:
            - containerPort: 8080`;

/* ================================================================
   MAIN PAGE
   ================================================================ */
export default function Home() {
  const [modes, setModes] = useState<Record<string, Mode>>({
    uc1: "before",
    uc2: "before",
    uc3: "before",
    uc4: "before",
  });

  const [activeNav, setActiveNav] = useState("intro");

  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_ITEMS.map((n) => document.getElementById(n.id));
      for (let i = sections.length - 1; i >= 0; i--) {
        const s = sections[i];
        if (s && s.getBoundingClientRect().top <= 120) {
          setActiveNav(NAV_ITEMS[i].id);
          return;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMode = (uc: string) => {
    setModes((prev) => ({
      ...prev,
      [uc]: prev[uc] === "before" ? "after" : "before",
    }));
  };

  return (
    <div className="min-h-screen bg-slate-900">
      {/* ===== STICKY NAV (below SiteHeader) ===== */}
      <nav className="fixed top-14 left-0 right-0 z-50 bg-slate-900/90 backdrop-blur-lg border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center gap-1 overflow-x-auto">
          <span className="text-sm font-bold text-white mr-4 shrink-0">
            EKS + NLB <span className="text-blue-400">Cost Guide</span>
          </span>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeNav === item.id ? "active" : ""}`}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 pt-32 pb-20">
        <DocsBreadcrumb segments={breadcrumbHubAwsEksNlb} />

        {/* ===== HERO / INTRO ===== */}
        <section id="intro" className="mb-16 pt-2">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-black text-white mb-4">
              EKS + NLB: Tối ưu chi phí{" "}
              <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent">
                Cross-AZ Data Transfer
              </span>
            </h1>
            <p className="text-slate-400 text-base max-w-2xl mx-auto leading-relaxed">
              Deep dive cho DevOps — Hiểu tại sao EKS tốn tiền cross-AZ hơn EC2, cách CoreDNS gây ra chi phí ẩn,
              và 4 use-case tối ưu với YAML cấu hình sẵn.
            </p>
          </div>

          {/* Key problem card */}
          <div className="section-card max-w-3xl mx-auto">
            <h2 className="text-lg font-bold text-red-400 mb-4 flex items-center gap-2">
              <span>🔥</span> Tại sao EKS cross-AZ cost lại CAO HƠN EC2?
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                <h3 className="text-sm font-bold text-slate-300 mb-2">EC2 thuần</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  1 request = 1 lần cross-AZ tối đa (Client → Server). Bạn kiểm soát hoàn toàn vị trí của server.
                </p>
                <div className="mt-2">
                  <span className="cost-badge cost-charge">Tối đa $0.02/GB</span>
                </div>
              </div>
              <div className="bg-red-500/5 rounded-lg p-4 border border-red-500/20">
                <h3 className="text-sm font-bold text-red-400 mb-2">EKS + NLB</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  1 request có thể cross-AZ <strong className="text-red-400">3 lần</strong>: Pod → CoreDNS → NLB → Target Pod. Mỗi hop đều có thể sang AZ khác.
                </p>
                <div className="mt-2">
                  <span className="cost-badge cost-charge">Tối đa $0.06/GB!</span>
                  <span className="text-[10px] text-red-400 ml-1">gấp 3x</span>
                </div>
              </div>
            </div>

            {/* Visual comparison */}
            <div className="mt-6 eks-guide-canvas p-6">
              <h3 className="text-sm font-bold text-slate-800 mb-5 text-center">So sánh flow: EC2 vs EKS</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <div className="text-sm font-bold text-blue-700 mb-3 text-center">EC2 (1 hop)</div>
                  <div className="flex items-center justify-center gap-2 flex-wrap">
                    <MiniBox label="Client" color="#d97706" />
                    <Arrow type="cost" />
                    <MiniBox label="EC2" color="#0891b2" />
                    <span className="cost-badge cost-charge text-[10px] ml-1">$0.02</span>
                  </div>
                </div>
                <div>
                  <div className="text-sm font-bold text-red-600 mb-3 text-center">EKS (3+ hops)</div>
                  <div className="flex items-center justify-center gap-2 flex-wrap">
                    <MiniBox label="Pod" color="#0891b2" />
                    <Arrow type="cost" />
                    <MiniBox label="CoreDNS" color="#7c3aed" />
                    <Arrow type="cost" />
                    <MiniBox label="NLB" color="#d97706" />
                    <Arrow type="cost" />
                    <MiniBox label="Pod" color="#0891b2" />
                    <span className="cost-badge cost-charge text-[10px] ml-1">$0.06</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== CORE CONCEPTS ===== */}
        <section id="concepts" className="mb-16">
          <h2 className="text-2xl font-black text-white mb-6">Core Concepts cần hiểu trước</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                icon: "🔗",
                title: "Inter-AZ Data Transfer",
                desc: "Mỗi lần data đi qua boundary giữa 2 AZ, AWS tính phí $0.01/GB ở sender và $0.01/GB ở receiver → tổng $0.02/GB. Trong EKS, 1 request có thể cross-AZ nhiều lần qua các hop khác nhau.",
                color: "#ef4444",
              },
              {
                icon: "🔍",
                title: "CoreDNS = \"Client\" trong K8s",
                desc: "Khi Pod cần gọi Service khác, nó đầu tiên gọi CoreDNS để resolve DNS. CoreDNS chạy dưới dạng Deployment với nhiều pod trải trên nhiều AZ. Nếu Pod gọi CoreDNS ở AZ khác → cross-AZ ngay ở bước đầu tiên!",
                color: "#8b5cf6",
              },
              {
                icon: "⚖️",
                title: "NLB Zonal Affinity",
                desc: "Khi bật 100% zonal affinity, Route 53 ưu tiên trả NLB IP cùng AZ với client. Điều này giữ traffic Client→NLB trong cùng AZ → miễn phí. Nếu không bật, client có thể bị route đến NLB ở bất kỳ AZ nào.",
                color: "#f59e0b",
              },
              {
                icon: "🗺️",
                title: "Topology-Aware Routing (TAR)",
                desc: "Kubernetes feature giúp Service trả về endpoint IPs ưu tiên cùng zone với caller. Khi bật TAR, kube-proxy/EndpointSlice chỉ trả IP của Pod cùng AZ → tránh cross-AZ ngay từ bước DNS resolution.",
                color: "#10b981",
              },
              {
                icon: "🏠",
                title: "externalTrafficPolicy: Local",
                desc: "Khi set \"Local\", traffic từ NLB chỉ được forward đến Pod chạy trên cùng Node với NLB target. Bỏ qua kube-proxy cross-node routing → giảm 1 cross-zone hop. Lưu ý: cần đảm bảo mỗi AZ đều có Pod chạy.",
                color: "#3b82f6",
              },
              {
                icon: "📍",
                title: "internalTrafficPolicy: Local",
                desc: "Giống externalTrafficPolicy nhưng cho internal cluster traffic. Khi set \"Local\" trên CoreDNS Service, Pod chỉ gọi CoreDNS trên cùng Node → giữ DNS lookup trong cùng AZ → miễn phí.",
                color: "#06b6d4",
              },
            ].map((item, i) => (
              <div key={i} className="section-card !p-5">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <h3 className="text-sm font-bold mb-1" style={{ color: item.color }}>{item.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===== USE CASE 1 ===== */}
        <section id="uc1" className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="usecase-badge bg-blue-500/10 text-blue-400 border border-blue-500/20">
              Use Case 1
            </span>
            <h2 className="text-xl font-bold text-white">External Ingress via NLB</h2>
          </div>
          <p className="text-sm text-slate-400 mb-6 leading-relaxed">
            Ứng dụng phổ biến nhất: Client từ Internet truy cập EKS cluster qua NLB. Đây là pattern cơ bản nhất
            nhưng cũng dễ gây cross-AZ cost nhất nếu không cấu hình đúng. Phù hợp cho web app, API gateway,
            hoặc bất kỳ service nào cần expose ra Internet.
          </p>

          {/* Toggle */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => toggleMode("uc1")}
              className={`toggle-btn toggle-before ${modes.uc1 === "before" ? "active" : ""}`}
            >
              Before (không tối ưu)
            </button>
            <button
              onClick={() => toggleMode("uc1")}
              className={`toggle-btn toggle-after ${modes.uc1 === "after" ? "active" : ""}`}
            >
              After (đã tối ưu)
            </button>
          </div>

          {/* Diagram */}
          <FlowDiagram mode={modes.uc1} useCase={1} />

          {/* YAML Config */}
          <h3 className="text-sm font-bold text-slate-300 mt-8 mb-3 flex items-center gap-2">
            <span className="text-base">📋</span> Cấu hình YAML — Service với NLB
          </h3>
          <CodeBlock filename="service-nlb-external.yaml">{UC1_YAML}</CodeBlock>

          {/* Key points */}
          <div className="section-card !p-5 mt-4 bg-blue-500/5 border-blue-500/15">
            <h3 className="text-sm font-bold text-blue-400 mb-2">Điểm mấu chốt</h3>
            <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
              <li><code className="bg-white/5 px-1 rounded">cross-zone-load-balancing-enabled: &quot;false&quot;</code> — Tắt cross-zone ở NLB level</li>
              <li><code className="bg-white/5 px-1 rounded">externalTrafficPolicy: Local</code> — Pod chỉ nhận traffic trên node có NLB ENI</li>
              <li><strong className="text-blue-400">Lưu ý:</strong> Cần đảm bảo mỗi AZ đều có Pod running → dùng HPA + Pod Topology Spread</li>
              <li><strong className="text-blue-400">Monitor:</strong> CloudWatch metric <code className="bg-white/5 px-1 rounded">ConsumedLCUs</code> và <code className="bg-white/5 px-1 rounded">ActiveFlowCount</code></li>
            </ul>
          </div>
        </section>

        {/* ===== USE CASE 2 ===== */}
        <section id="uc2" className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="usecase-badge bg-violet-500/10 text-violet-400 border border-violet-500/20">
              Use Case 2
            </span>
            <h2 className="text-xl font-bold text-white">CoreDNS + Topology-Aware Routing (Quan trọng nhất!)</h2>
          </div>
          <p className="text-sm text-slate-400 mb-6 leading-relaxed">
            Đây là use-case <strong className="text-violet-400">quan trọng nhất</strong> cho EKS. Trong Kubernetes, mọi inter-service communication đều đi qua CoreDNS.
            Nếu không tối ưu, mỗi DNS lookup có thể cross-AZ → cộng dồn thành chi phí khổng lồ. Bạn cần tối ưu 3 layer cùng lúc:
            CoreDNS Service + Target Service + NLB.
          </p>

          <div className="flex gap-2 mb-4">
            <button onClick={() => toggleMode("uc2")} className={`toggle-btn toggle-before ${modes.uc2 === "before" ? "active" : ""}`}>
              Before (3 lần cross-AZ)
            </button>
            <button onClick={() => toggleMode("uc2")} className={`toggle-btn toggle-after ${modes.uc2 === "after" ? "active" : ""}`}>
              After (3 layer tối ưu)
            </button>
          </div>

          <FlowDiagram mode={modes.uc2} useCase={2} />

          {/* Layer-by-layer config */}
          <h3 className="text-sm font-bold text-slate-300 mt-8 mb-3 flex items-center gap-2">
            <span className="text-base">📋</span> Layer 1: CoreDNS — internalTrafficPolicy: Local
          </h3>
          <CodeBlock filename="coredns-service.yaml">{UC2_COREDNS_YAML}</CodeBlock>

          <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4 my-4">
            <p className="text-xs text-amber-400 font-bold mb-1">Cách apply trên EKS managed CoreDNS:</p>
            <p className="text-xs text-slate-400">
              Edit ConfigMap <code className="bg-white/5 px-1 rounded">kube-system/coredns</code> hoặc patch trực tiếp Service:
              <code className="block mt-1 bg-black/30 p-2 rounded text-[11px] text-green-400">kubectl patch svc kube-dns -n kube-system -p {"'"}{"{\"spec\":{\"internalTrafficPolicy\":\"Local\"}}"}{"'"}</code>
            </p>
          </div>

          <h3 className="text-sm font-bold text-slate-300 mt-6 mb-3 flex items-center gap-2">
            <span className="text-base">📋</span> Layer 2+3: Internal NLB Service + TAR
          </h3>
          <CodeBlock filename="service-internal-nlb-tar.yaml">{UC2_NLB_YAML}</CodeBlock>

          <div className="section-card !p-5 mt-4 bg-violet-500/5 border-violet-500/15">
            <h3 className="text-sm font-bold text-violet-400 mb-2">Kiểm tra Topology-Aware Hints đã bật</h3>
            <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
              <li>Check kube-proxy arguments: <code className="bg-white/5 px-1 rounded">kubectl get ds kube-proxy -n kube-system -o yaml | grep topology-aware</code></li>
              <li>Nếu chưa bật: edit kube-proxy ConfigMap, thêm <code className="bg-white/5 px-1 rounded">--topology-aware-hints=true</code></li>
              <li>Check EndpointSlice hints: <code className="bg-white/5 px-1 rounded">kubectl get endpointslices -o yaml | grep hints</code> — nên thấy <code className="bg-white/5 px-1 rounded">zone:</code> hints</li>
              <li><strong className="text-violet-400">Lưu ý:</strong> TAR cần ít nhất 3 endpoint trở lên mới hoạt động. Với 2 endpoints, K8s sẽ fallback về round-robin.</li>
            </ul>
          </div>
        </section>

        {/* ===== USE CASE 3 ===== */}
        <section id="uc3" className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="usecase-badge bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              Use Case 3
            </span>
            <h2 className="text-xl font-bold text-white">gRPC / TCP Workloads với IP Mode</h2>
          </div>
          <p className="text-sm text-slate-400 mb-6 leading-relaxed">
            NLB hỗ trợ TCP/UDP natively — lý tưởng cho gRPC, game servers, IoT protocols, hoặc bất kỳ non-HTTP workload nào.
            Với IP target mode, NLB giao tiếp trực tiếp với Pod IP thay vì qua NodePort, loại bỏ hoàn toàn kube-proxy hop.
            Giảm latency và giảm thiểu cross-AZ risk.
          </p>

          <div className="flex gap-2 mb-4">
            <button onClick={() => toggleMode("uc3")} className={`toggle-btn toggle-before ${modes.uc3 === "before" ? "active" : ""}`}>
              Instance Mode
            </button>
            <button onClick={() => toggleMode("uc3")} className={`toggle-btn toggle-after ${modes.uc3 === "after" ? "active" : ""}`}>
              IP Mode
            </button>
          </div>

          <FlowDiagram mode={modes.uc3} useCase={3} />

          <h3 className="text-sm font-bold text-slate-300 mt-8 mb-3 flex items-center gap-2">
            <span className="text-base">📋</span> Cấu hình NLB IP Mode cho gRPC
          </h3>
          <CodeBlock filename="service-grpc-nlb-ip.yaml">{UC3_YAML}</CodeBlock>

          <div className="section-card !p-5 mt-4 bg-cyan-500/5 border-cyan-500/15">
            <h3 className="text-sm font-bold text-cyan-400 mb-2">Yêu cầu cho IP Mode</h3>
            <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
              <li><strong className="text-cyan-400">AWS VPC CNI</strong> (mặc định) — không dùng Calico/Canal cho IP target mode</li>
              <li>Enable <code className="bg-white/5 px-1 rounded">ENABLE_PREFIX_DELEGATION=true</code> trên aws-node daemonset</li>
              <li>Security Group gán trực tiếp cho Pod (dùng <code className="bg-white/5 px-1 rounded">SecurityGroupPolicy</code> CRD)</li>
              <li><strong className="text-cyan-400">Warm ENI:</strong> NLB cần target đăng ký trước khi traffic đến → dùng <code className="bg-white/5 px-1 rounded">aws-load-balancer-target-group-config</code> annotation</li>
            </ul>
          </div>
        </section>

        {/* ===== USE CASE 4 ===== */}
        <section id="uc4" className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="usecase-badge bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Use Case 4
            </span>
            <h2 className="text-xl font-bold text-white">Topology Spread Constraints — Phân bổ Pod đều</h2>
          </div>
          <p className="text-sm text-slate-400 mb-6 leading-relaxed">
            Tất cả các tối ưu ở trên đều phụ thuộc vào việc pods được phân bổ đều trên các AZ. Nếu AZ-a có 5 pod
            còn AZ-b chỉ có 1 pod → cross-zone load balancing (nếu bật) hoặc overload (nếu tắt). Topology Spread
            Constraints đảm bảo Kubernetes scheduler phân bổ pod đều.
          </p>

          <div className="flex gap-2 mb-4">
            <button onClick={() => toggleMode("uc4")} className={`toggle-btn toggle-before ${modes.uc4 === "before" ? "active" : ""}`}>
              Skewed (5-1-2)
            </button>
            <button onClick={() => toggleMode("uc4")} className={`toggle-btn toggle-after ${modes.uc4 === "after" ? "active" : ""}`}>
              Balanced (3-3-3)
            </button>
          </div>

          <FlowDiagram mode={modes.uc4} useCase={4} />

          <h3 className="text-sm font-bold text-slate-300 mt-8 mb-3 flex items-center gap-2">
            <span className="text-base">📋</span> Cấu hình Topology Spread Constraints
          </h3>
          <CodeBlock filename="deployment-topology-spread.yaml">{UC4_YAML}</CodeBlock>

          <div className="section-card !p-5 mt-4 bg-emerald-500/5 border-emerald-500/15">
            <h3 className="text-sm font-bold text-emerald-400 mb-2">Lưu ý khi sử dụng</h3>
            <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
              <li><code className="bg-white/5 px-1 rounded">maxSkew: 1</code> → mỗi AZ chênh lệch tối đa 1 pod. Có thể tăng lên 2-3 nếu cần linh hoạt hơn.</li>
              <li><code className="bg-white/5 px-1 rounded">whenUnsatisfiable: DoNotSchedule</code> → cứng, không schedule nếu vi phạm. Dùng <code className="bg-white/5 px-1 rounded">ScheduleAnyway</code> cho soft constraint.</li>
              <li><strong className="text-emerald-400">Tích hợp với Cluster Autoscaler:</strong> Nếu node không đủ ở 1 AZ, pod sẽ Pending → CA sẽ tạo node mới ở AZ đó.</li>
              <li>Kết hợp với <code className="bg-white/5 px-1 rounded">podAntiAffinity</code> để tránh nhiều pod của cùng Deployment trên 1 node.</li>
            </ul>
          </div>
        </section>

        {/* ===== SUMMARY TABLE ===== */}
        <section id="summary" className="mb-16">
          <h2 className="text-2xl font-black text-white mb-6">Tổng kết so sánh</h2>

          <div className="section-card overflow-x-auto">
            <table className="summary-table">
              <thead>
                <tr>
                  <th>Use Case</th>
                  <th>Trước (Before)</th>
                  <th>Sau (After)</th>
                  <th>Config Keys</th>
                  <th>Độ khó</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-blue-400 font-semibold">UC1: External Ingress</td>
                  <td><span className="cost-badge cost-charge">$0.02-0.04/GB</span></td>
                  <td><span className="cost-badge cost-free">$0.00/GB</span></td>
                  <td className="text-xs">cross-zone: false, externalTrafficPolicy: Local</td>
                  <td className="text-yellow-400">Dễ</td>
                </tr>
                <tr>
                  <td className="text-violet-400 font-semibold">UC2: CoreDNS + TAR</td>
                  <td><span className="cost-badge cost-charge">$0.04-0.06/GB</span></td>
                  <td><span className="cost-badge cost-free">$0.00/GB</span></td>
                  <td className="text-xs">internalTrafficPolicy: Local, TAR: auto, cross-zone: false</td>
                  <td className="text-red-400">Trung bình-Khó</td>
                </tr>
                <tr>
                  <td className="text-cyan-400 font-semibold">UC3: gRPC IP Mode</td>
                  <td><span className="cost-badge cost-charge">$0.02-0.04/GB</span></td>
                  <td><span className="cost-badge cost-free">$0.00/GB</span></td>
                  <td className="text-xs">nlb-target-type: ip, externalTrafficPolicy: Local</td>
                  <td className="text-yellow-400">Trung bình</td>
                </tr>
                <tr>
                  <td className="text-emerald-400 font-semibold">UC4: Topology Spread</td>
                  <td><span className="cost-badge cost-charge">Không đều</span></td>
                  <td><span className="cost-badge cost-free">Balanced</span></td>
                  <td className="text-xs">topologySpreadConstraints, maxSkew: 1</td>
                  <td className="text-green-400">Dễ</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Implementation order */}
          <div className="section-card !p-5 mt-6 bg-gradient-to-r from-blue-500/5 via-violet-500/5 to-emerald-500/5">
            <h3 className="text-base font-bold text-white mb-4">Thứ tự triển khai khuyến nghị</h3>
            <div className="grid md:grid-cols-4 gap-3">
              {[
                { step: "1", title: "UC4: Topology Spread", desc: "Phân bổ Pod đều trước → foundation cho mọi tối ưu khác", color: "#10b981" },
                { step: "2", title: "UC1: External Ingress", desc: "Dễ nhất, apply ngay, tiết kiệm nhanh", color: "#3b82f6" },
                { step: "3", title: "UC2: CoreDNS + TAR", desc: "Phức tạp nhất nhưng tiết kiệm nhiều nhất cho internal traffic", color: "#8b5cf6" },
                { step: "4", title: "UC3: IP Mode", desc: "Tối ưu thêm cho gRPC/TCP workloads", color: "#06b6d4" },
              ].map((s) => (
                <div key={s.step} className="bg-slate-800/60 rounded-lg p-4 border border-slate-700 relative">
                  <div
                    className="absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: s.color }}
                  >
                    {s.step}
                  </div>
                  <h4 className="text-xs font-bold mt-1 mb-1" style={{ color: s.color }}>{s.title}</h4>
                  <p className="text-[10px] text-slate-400 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

/* ===== Mini Helper Components ===== */
function MiniBox({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="text-xs md:text-sm px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap shadow-sm"
      style={{ background: `${color}22`, color: color, border: `1.5px solid ${color}55` }}
    >
      {label}
    </span>
  );
}

function Arrow({ type }: { type: "free" | "cost" }) {
  return (
    <span
      className={`text-xl md:text-2xl font-bold ${type === "free" ? "text-emerald-600" : "text-red-600"}`}
      style={{ animation: "pulse 1.5s infinite" }}
    >
      →
    </span>
  );
}
