import "@/styles/wiki/wiki-flow-animations.css";

/** Luồng Internet → IGW → ALB → workers (một AZ — khái niệm từ VPC diagram) */
export function AwsNetworkIngressFlowSvg() {
  return (
    <svg
      viewBox="0 0 560 200"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full"
      role="img"
      aria-label="Luồng ingress từ Internet qua IGW và ALB vào private subnet"
    >
      <title>PROD VPC — ingress path (khái niệm)</title>
      <rect x="200" y="8" width="160" height="36" rx="8" fill="rgba(239,68,68,0.12)" stroke="#ef4444" strokeWidth="1.2" />
      <text x="280" y="24" textAnchor="middle" fontSize="10" fill="#f87171" fontWeight="700" fontFamily="var(--font-wiki-mono),monospace">
        Internet
      </text>
      <text x="280" y="38" textAnchor="middle" fontSize="8" fill="#94a3b8" fontFamily="var(--font-wiki-mono),monospace">
        Users / GitHub OIDC
      </text>

      <path className="wiki-flow-path" d="M 280 44 L 280 58" stroke="#3b82f6" strokeWidth="2" fill="none" />

      <rect x="212" y="58" width="136" height="32" rx="6" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" strokeWidth="1.2" />
      <text x="280" y="78" textAnchor="middle" fontSize="9" fill="#60a5fa" fontWeight="700" fontFamily="var(--font-wiki-mono),monospace">
        Internet Gateway
      </text>

      <path className="wiki-flow-path" d="M 280 90 L 280 104" stroke="#3b82f6" strokeWidth="2" fill="none" />

      <rect x="48" y="104" width="200" height="72" rx="8" fill="rgba(59,130,246,0.06)" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4 2" />
      <text x="148" y="124" textAnchor="middle" fontSize="9" fill="#60a5fa" fontWeight="700" fontFamily="var(--font-wiki-mono),monospace">
        PUBLIC subnet
      </text>
      <rect x="72" y="132" width="152" height="36" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" strokeWidth="1" />
      <text x="148" y="154" textAnchor="middle" fontSize="10" fill="#93c5fd" fontWeight="700" fontFamily="var(--font-wiki-mono),monospace">
        ALB :443
      </text>

      <path className="wiki-flow-path" d="M 248 148 L 312 148" stroke="#00ff88" strokeWidth="1.8" fill="none" />

      <rect x="312" y="104" width="200" height="72" rx="8" fill="rgba(139,92,246,0.06)" stroke="#7c3aed" strokeWidth="1" strokeDasharray="4 2" />
      <text x="412" y="124" textAnchor="middle" fontSize="9" fill="#a78bfa" fontWeight="700" fontFamily="var(--font-wiki-mono),monospace">
        PRIVATE subnet
      </text>
      <rect x="336" y="132" width="152" height="36" rx="6" fill="rgba(30,41,59,0.8)" stroke="#334155" strokeWidth="1" />
      <text x="412" y="154" textAnchor="middle" fontSize="9" fill="#cbd5e1" fontWeight="700" fontFamily="var(--font-wiki-mono),monospace">
        EKS workers / Pods
      </text>
    </svg>
  );
}
