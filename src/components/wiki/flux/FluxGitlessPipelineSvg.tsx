import "@/styles/wiki/wiki-flow-animations.css";

/** Gitless path: build → OCI artifact → cluster (rút gọn D2) */
export function FluxGitlessPipelineSvg() {
  return (
    <svg
      viewBox="0 0 640 120"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full"
      role="img"
      aria-label="OCI artifact được Flux Operator kéo về cluster"
    >
      <title>Gitless GitOps — OCI delivery</title>
      <rect x="8" y="28" width="120" height="64" rx="8" fill="rgba(61,214,140,0.08)" stroke="rgba(61,214,140,0.35)" strokeWidth="1" />
      <text x="68" y="52" textAnchor="middle" fontSize="10" fill="#e8f0ff" fontWeight="600" fontFamily="var(--font-wiki-mono),monospace">
        CI / Build
      </text>
      <text x="68" y="72" textAnchor="middle" fontSize="8" fill="#8899b4" fontFamily="var(--font-wiki-mono),monospace">
        push artifact
      </text>

      <path
        className="wiki-flow-path"
        d="M 128 60 L 200 60"
        stroke="#3dd68c"
        strokeWidth="1.5"
        fill="none"
      />

      <rect x="200" y="22" width="140" height="76" rx="8" fill="rgba(0,180,216,0.08)" stroke="rgba(0,180,216,0.35)" strokeWidth="1" />
      <text x="270" y="48" textAnchor="middle" fontSize="10" fill="#e8f0ff" fontWeight="600" fontFamily="var(--font-wiki-mono),monospace">
        OCI Registry
      </text>
      <text x="270" y="64" textAnchor="middle" fontSize="8" fill="#8899b4" fontFamily="var(--font-wiki-mono),monospace">
        signed bundle
      </text>
      <text x="270" y="82" textAnchor="middle" fontSize="8" fill="#00b4d8" fontFamily="var(--font-wiki-mono),monospace">
        no Git in path
      </text>

      <path
        className="wiki-flow-path"
        d="M 340 60 L 400 60"
        stroke="#3dd68c"
        strokeWidth="1.5"
        fill="none"
      />

      <rect x="400" y="24" width="110" height="72" rx="8" fill="rgba(168,85,247,0.08)" stroke="rgba(168,85,247,0.35)" strokeWidth="1" />
      <text x="455" y="50" textAnchor="middle" fontSize="10" fill="#e8f0ff" fontWeight="600" fontFamily="var(--font-wiki-mono),monospace">
        Flux Operator
      </text>
      <text x="455" y="68" textAnchor="middle" fontSize="8" fill="#8899b4" fontFamily="var(--font-wiki-mono),monospace">
        reconcile
      </text>

      <path
        className="wiki-flow-path"
        d="M 510 60 L 540 60"
        stroke="#3dd68c"
        strokeWidth="1.5"
        fill="none"
      />

      <rect x="540" y="26" width="92" height="68" rx="8" fill="rgba(247,127,0,0.08)" stroke="rgba(247,127,0,0.35)" strokeWidth="1" />
      <text x="586" y="52" textAnchor="middle" fontSize="10" fill="#e8f0ff" fontWeight="600" fontFamily="var(--font-wiki-mono),monospace">
        Cluster
      </text>
      <text x="586" y="72" textAnchor="middle" fontSize="8" fill="#8899b4" fontFamily="var(--font-wiki-mono),monospace">
        workloads
      </text>
    </svg>
  );
}
