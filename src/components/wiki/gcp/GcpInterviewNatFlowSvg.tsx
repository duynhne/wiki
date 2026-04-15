/** GCP Interview Q1 — NAT/GLB mini diagram; ids prefixed gcp-iq- */
export function GcpInterviewNatFlowSvg() {
  return (
    <svg
      viewBox="0 0 400 220"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full max-w-[min(400px,100%)] block"
      style={{ fontFamily: "var(--font-wiki-mono), ui-monospace, monospace" }}
      role="img"
      aria-label="GCP inbound vs outbound vs GCP APIs"
    >
      <title>GCP networking interview flows</title>
<defs>
            <marker id="gcp-iq-b" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto"><polygon points="0 0,6 2.5,0 5" fill="#4285f4"/></marker>
            <marker id="gcp-iq-y" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto"><polygon points="0 0,6 2.5,0 5" fill="#fbbc04"/></marker>
            <marker id="gcp-iq-g" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto"><polygon points="0 0,6 2.5,0 5" fill="#34a853"/></marker>
            <marker id="gcp-iq-r" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto"><polygon points="0 0,6 2.5,0 5" fill="#ea4335"/></marker>
          </defs>
          <text x="8" y="14" fontSize="7.5" fill="#4285f4" fontWeight="700">Inbound (internet → GKE pod):</text>
          <rect x="8" y="20" width="52" height="24" rx="2" fill="rgba(100,116,139,0.1)" stroke="rgba(100,116,139,0.3)" strokeWidth="1"/>
          <text x="34" y="36" textAnchor="middle" fontSize="7" fill="#94a3b8">🌍 Internet</text>
          <line x1="60" y1="32" x2="76" y2="32" stroke="#4285f4" strokeWidth="1.5" markerEnd="url(#gcp-iq-b)"/>
          <rect x="76" y="20" width="74" height="24" rx="2" fill="rgba(66,133,244,0.1)" stroke="#4285f4" strokeWidth="1.2"/>
          <text x="113" y="30" textAnchor="middle" fontSize="7" fill="#4285f4" fontWeight="700">GLB</text>
          <text x="113" y="40" textAnchor="middle" fontSize="6.5" fill="#64748b">Cloud Armor</text>
          <line x1="150" y1="32" x2="166" y2="32" stroke="#4285f4" strokeWidth="1.5" markerEnd="url(#gcp-iq-b)"/>
          <rect x="166" y="20" width="80" height="24" rx="2" fill="rgba(66,133,244,0.08)" stroke="rgba(66,133,244,0.3)" strokeWidth="1"/>
          <text x="206" y="30" textAnchor="middle" fontSize="7" fill="#4285f4">Backend Service</text>
          <text x="206" y="40" textAnchor="middle" fontSize="6.5" fill="#64748b">NEG (pod IP)</text>
          <line x1="246" y1="32" x2="262" y2="32" stroke="#4285f4" strokeWidth="1.5" markerEnd="url(#gcp-iq-b)"/>
          <rect x="262" y="20" width="72" height="24" rx="2" fill="rgba(52,168,83,0.08)" stroke="rgba(52,168,83,0.25)" strokeWidth="1.2"/>
          <text x="298" y="30" textAnchor="middle" fontSize="7" fill="#34a853">GKE Pod</text>
          <text x="298" y="40" textAnchor="middle" fontSize="6.5" fill="#64748b">private IP</text>
          <text x="348" y="32" fontSize="6.5" fill="#34a853">✓ no public IP</text>
          <text x="8" y="62" fontSize="7.5" fill="#fbbc04" fontWeight="700">Outbound (pod → internet: pypi, github):</text>
          <rect x="8" y="68" width="72" height="24" rx="2" fill="rgba(52,168,83,0.08)" stroke="rgba(52,168,83,0.25)" strokeWidth="1"/>
          <text x="44" y="84" textAnchor="middle" fontSize="7" fill="#34a853">GKE Pod</text>
          <line x1="80" y1="80" x2="96" y2="80" stroke="#fbbc04" strokeWidth="1.5" markerEnd="url(#gcp-iq-y)"/>
          <rect x="96" y="68" width="80" height="24" rx="2" fill="rgba(251,188,4,0.1)" stroke="#fbbc04" strokeWidth="1.2"/>
          <text x="136" y="78" textAnchor="middle" fontSize="7" fill="#fbbc04" fontWeight="700">Cloud NAT</text>
          <text x="136" y="88" textAnchor="middle" fontSize="6.5" fill="#64748b">+ Cloud Router</text>
          <line x1="176" y1="80" x2="192" y2="80" stroke="#fbbc04" strokeWidth="1.5" markerEnd="url(#gcp-iq-y)"/>
          <rect x="192" y="68" width="52" height="24" rx="2" fill="rgba(100,116,139,0.08)" stroke="rgba(100,116,139,0.2)" strokeWidth="1"/>
          <text x="218" y="84" textAnchor="middle" fontSize="7" fill="#94a3b8">🌍 Internet</text>
          <line x1="244" y1="80" x2="260" y2="80" stroke="rgba(234,67,53,0.3)" strokeWidth="1" strokeDasharray="3,2"/>
          <text x="280" y="78" fontSize="6.5" fill="#ea4335">no inbound ←</text>
          <text x="8" y="112" fontSize="7.5" fill="#8b5cf6" fontWeight="700">Outbound (pod → GCP APIs: Secret Manager, GCS):</text>
          <rect x="8" y="118" width="72" height="24" rx="2" fill="rgba(52,168,83,0.08)" stroke="rgba(52,168,83,0.25)" strokeWidth="1"/>
          <text x="44" y="134" textAnchor="middle" fontSize="7" fill="#34a853">GKE Pod</text>
          <line x1="80" y1="130" x2="96" y2="130" stroke="#8b5cf6" strokeWidth="1.5" markerEnd="url(#gcp-iq-b)"/>
          <rect x="96" y="118" width="90" height="24" rx="2" fill="rgba(139,92,246,0.08)" stroke="rgba(139,92,246,0.25)" strokeWidth="1.2"/>
          <text x="141" y="128" textAnchor="middle" fontSize="7" fill="#8b5cf6" fontWeight="700">PSC Endpoint</text>
          <text x="141" y="138" textAnchor="middle" fontSize="6.5" fill="#64748b">10.10.200.4 (DNS)</text>
          <line x1="186" y1="130" x2="202" y2="130" stroke="#8b5cf6" strokeWidth="1.5" markerEnd="url(#gcp-iq-b)"/>
          <rect x="202" y="118" width="100" height="24" rx="2" fill="rgba(139,92,246,0.1)" stroke="#8b5cf6" strokeWidth="1.2"/>
          <text x="252" y="128" textAnchor="middle" fontSize="7" fill="#8b5cf6">GCP APIs</text>
          <text x="252" y="138" textAnchor="middle" fontSize="6.5" fill="#64748b">Google backbone</text>
          <text x="316" y="130" fontSize="6.5" fill="#8b5cf6">no NAT, no internet</text>
          <rect x="8" y="154" width="384" height="60" rx="3" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
          <text x="8" y="166" fontSize="6.5" fill="#4285f4" fontWeight="700">AWS IGW ↔</text>
          <text x="70" y="166" fontSize="6.5" fill="#64748b">GCP default internet gw (ẩn, auto) + GLB cho inbound</text>
          <text x="8" y="178" fontSize="6.5" fill="#fbbc04" fontWeight="700">AWS NAT GW ↔</text>
          <text x="70" y="178" fontSize="6.5" fill="#64748b">GCP Cloud NAT (attach Cloud Router, không attach subnet)</text>
          <text x="8" y="190" fontSize="6.5" fill="#8b5cf6" fontWeight="700">AWS VPC Endpoint ↔</text>
          <text x="70" y="190" fontSize="6.5" fill="#64748b">GCP Private Service Connect (PSC) + Private Google Access</text>
          <text x="8" y="202" fontSize="6.5" fill="#94a3b8" fontWeight="700">AWS public subnet ↔</text>
          <text x="70" y="202" fontSize="6.5" fill="#64748b">GCP không có concept này — GLB nhận traffic, pod luôn private</text>
          <text x="8" y="214" fontSize="6.5" fill="#34a853" fontWeight="700">Key diff:</text>
          <text x="50" y="214" fontSize="6.5" fill="#ea4335">GCP VPC global → 1 VPC nhiều region, không phải regional như AWS</text>
    </svg>
  );
}
