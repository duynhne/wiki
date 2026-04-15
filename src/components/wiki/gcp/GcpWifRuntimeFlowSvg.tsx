/** Compact runtime flow — Workload Identity on GKE (wiki semantic). */
export function GcpWifRuntimeFlowSvg() {
  return (
    <svg
      viewBox="0 0 720 88"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full"
      style={{ fontFamily: "var(--font-wiki-mono), monospace" }}
      role="img"
      aria-label="Workload Identity token flow"
    >
      <title>WIF runtime</title>
      <defs>
        <marker id="gcp-wif-a" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0 0,6 2.5,0 5" fill="#34a853" />
        </marker>
      </defs>
      <rect x="8" y="12" width="100" height="56" rx="4" fill="rgba(52,168,83,0.06)" stroke="rgba(52,168,83,0.2)" strokeWidth="1" />
      <text x="58" y="32" textAnchor="middle" fontSize="8" fill="#34a853" fontWeight="700">
        Pod
      </text>
      <text x="58" y="46" textAnchor="middle" fontSize="7" fill="#64748b">
        K8s SA annotated
      </text>
      <text x="58" y="58" textAnchor="middle" fontSize="6.5" fill="#94a3b8">
        metadata GET
      </text>
      <line x1="108" y1="40" x2="128" y2="40" stroke="#34a853" strokeWidth="1.5" markerEnd="url(#gcp-wif-a)" />
      <rect x="128" y="12" width="130" height="56" rx="4" fill="rgba(66,133,244,0.06)" stroke="rgba(66,133,244,0.25)" strokeWidth="1" />
      <text x="193" y="30" textAnchor="middle" fontSize="8" fill="#4285f4" fontWeight="700">
        GKE Metadata Server
      </text>
      <text x="193" y="44" textAnchor="middle" fontSize="7" fill="#64748b">
        intercept + OIDC token
      </text>
      <text x="193" y="56" textAnchor="middle" fontSize="6.5" fill="#94a3b8">
        (node-local)
      </text>
      <line x1="258" y1="40" x2="278" y2="40" stroke="#34a853" strokeWidth="1.5" markerEnd="url(#gcp-wif-a)" />
      <rect x="278" y="12" width="120" height="56" rx="4" fill="rgba(139,92,246,0.06)" stroke="rgba(139,92,246,0.2)" strokeWidth="1" />
      <text x="338" y="30" textAnchor="middle" fontSize="8" fill="#8b5cf6" fontWeight="700">
        Cloud STS
      </text>
      <text x="338" y="44" textAnchor="middle" fontSize="7" fill="#64748b">
        token exchange
      </text>
      <text x="338" y="56" textAnchor="middle" fontSize="6.5" fill="#94a3b8">
        workload pool
      </text>
      <line x1="398" y1="40" x2="418" y2="40" stroke="#34a853" strokeWidth="1.5" markerEnd="url(#gcp-wif-a)" />
      <rect x="418" y="12" width="130" height="56" rx="4" fill="rgba(251,188,4,0.06)" stroke="rgba(251,188,4,0.2)" strokeWidth="1" />
      <text x="483" y="30" textAnchor="middle" fontSize="8" fill="#fbbc04" fontWeight="700">
        GCP Service Account
      </text>
      <text x="483" y="44" textAnchor="middle" fontSize="7" fill="#64748b">
        access token ~1h
      </text>
      <text x="483" y="56" textAnchor="middle" fontSize="6.5" fill="#94a3b8">
        IAM binding
      </text>
      <line x1="548" y1="40" x2="568" y2="40" stroke="#34a853" strokeWidth="1.5" markerEnd="url(#gcp-wif-a)" />
      <rect x="568" y="12" width="144" height="56" rx="4" fill="rgba(0,188,212,0.06)" stroke="rgba(0,188,212,0.2)" strokeWidth="1" />
      <text x="640" y="32" textAnchor="middle" fontSize="8" fill="#00bcd4" fontWeight="700">
        GCP APIs
      </text>
      <text x="640" y="46" textAnchor="middle" fontSize="7" fill="#64748b">
        SM · GCS · AR · SQL
      </text>
      <text x="8" y="82" fontSize="6.5" fill="#64748b">
        Không JSON key trên pod — binding Terraform: workloadIdentityUser trên GCP SA.
      </text>
    </svg>
  );
}
