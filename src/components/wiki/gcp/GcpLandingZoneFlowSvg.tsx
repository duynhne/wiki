import "@/styles/wiki/wiki-flow-animations.css";

/** Sơ đồ hierarchy rút gọn — luồng dashed có animation (wiki-flow-path) */
export function GcpLandingZoneFlowSvg() {
  return (
    <svg
      viewBox="0 0 720 200"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full max-w-3xl"
      role="img"
      aria-label="Organization xuống Folders và Projects"
    >
      <title>Resource hierarchy — Organization → Folders → Projects</title>
      <rect x="220" y="8" width="280" height="44" rx="6" fill="rgba(66,133,244,0.15)" stroke="#4285f4" strokeWidth="1.2" />
      <text x="360" y="28" textAnchor="middle" fontSize="11" fill="#4285f4" fontWeight="700" fontFamily="var(--font-wiki-mono),monospace">
        ORGANIZATION
      </text>
      <text x="360" y="44" textAnchor="middle" fontSize="10" fill="#e8edf5" fontFamily="var(--font-wiki-mono),monospace">
        duynguyen.com
      </text>

      <path className="wiki-flow-path" d="M 360 52 L 360 78" stroke="#4285f4" strokeWidth="1.5" fill="none" />

      <rect x="260" y="78" width="200" height="36" rx="4" fill="rgba(251,188,4,0.1)" stroke="#fbbc04" strokeWidth="1" />
      <text x="360" y="100" textAnchor="middle" fontSize="9" fill="#fbbc04" fontFamily="var(--font-wiki-mono),monospace">
        Folders (PROD / Non-Prod / Shared)
      </text>

      <path className="wiki-flow-path" d="M 360 114 L 360 132" stroke="#34a853" strokeWidth="1.5" fill="none" />

      <rect x="40" y="132" width="180" height="56" rx="6" fill="rgba(52,168,83,0.08)" stroke="#34a853" strokeWidth="1" />
      <text x="130" y="154" textAnchor="middle" fontSize="9" fill="#34a853" fontWeight="700" fontFamily="var(--font-wiki-mono),monospace">
        Host / Network
      </text>
      <text x="130" y="172" textAnchor="middle" fontSize="8" fill="#8fa3bf" fontFamily="var(--font-wiki-mono),monospace">
        Shared VPC
      </text>

      <rect x="270" y="132" width="180" height="56" rx="6" fill="rgba(66,133,244,0.08)" stroke="#4285f4" strokeWidth="1" />
      <text x="360" y="154" textAnchor="middle" fontSize="9" fill="#4285f4" fontWeight="700" fontFamily="var(--font-wiki-mono),monospace">
        Workload Projects
      </text>
      <text x="360" y="172" textAnchor="middle" fontSize="8" fill="#8fa3bf" fontFamily="var(--font-wiki-mono),monospace">
        GKE · Cloud Run · Data
      </text>

      <rect x="500" y="132" width="180" height="56" rx="6" fill="rgba(234,67,53,0.08)" stroke="#ea4335" strokeWidth="1" />
      <text x="590" y="154" textAnchor="middle" fontSize="9" fill="#ea4335" fontWeight="700" fontFamily="var(--font-wiki-mono),monospace">
        Security / Audit
      </text>
      <text x="590" y="172" textAnchor="middle" fontSize="8" fill="#8fa3bf" fontFamily="var(--font-wiki-mono),monospace">
        SCC · Logging
      </text>

      <path className="wiki-flow-path" d="M 360 114 L 130 132" stroke="#556680" strokeWidth="1.2" fill="none" />
      <path className="wiki-flow-path" d="M 360 114 L 360 132" stroke="#556680" strokeWidth="1.2" fill="none" />
      <path className="wiki-flow-path" d="M 360 114 L 590 132" stroke="#556680" strokeWidth="1.2" fill="none" />
    </svg>
  );
}
