export function GcpInterviewQ4GcpFlowSvg() {
  return (
    <svg
      viewBox="0 0 860 100"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full"
      style={{ fontFamily: "var(--font-wiki-mono), monospace" }}
      role="img"
      aria-label="Internet qua Cloud Armor và GLB tới GKE pod private"
    >
      <title>GLB + Cloud Armor + IAP tới GKE</title>
      <defs>
        <marker id="gcp-q4-b" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0 0,6 2.5,0 5" fill="#4285f4" />
        </marker>
      </defs>
      <text x="8" y="14" fontSize="7.5" fill="#34a853" fontWeight="700">
        GCP — Internet → private pod:
      </text>
      <rect x="8" y="20" width="52" height="30" rx="2" fill="rgba(100,116,139,0.08)" stroke="rgba(100,116,139,0.2)" strokeWidth="1" />
      <text x="34" y="38" textAnchor="middle" fontSize="7" fill="#94a3b8">
        Client
      </text>
      <line x1="60" y1="35" x2="76" y2="35" stroke="#4285f4" strokeWidth="1.5" markerEnd="url(#gcp-q4-b)" />
      <rect x="76" y="20" width="84" height="30" rx="2" fill="rgba(234,67,53,0.08)" stroke="#ea4335" strokeWidth="1.5" />
      <text x="118" y="32" textAnchor="middle" fontSize="7" fill="#ea4335" fontWeight="700">
        Cloud Armor
      </text>
      <text x="118" y="43" textAnchor="middle" fontSize="7" fill="#64748b">
        WAF + DDoS
      </text>
      <line x1="160" y1="35" x2="176" y2="35" stroke="#4285f4" strokeWidth="1.5" markerEnd="url(#gcp-q4-b)" />
      <rect x="176" y="20" width="84" height="30" rx="2" fill="rgba(66,133,244,0.1)" stroke="#4285f4" strokeWidth="1.5" />
      <text x="218" y="32" textAnchor="middle" fontSize="7.5" fill="#4285f4" fontWeight="700">
        GLB HTTPS
      </text>
      <text x="218" y="43" textAnchor="middle" fontSize="7" fill="#64748b">
        TLS termination
      </text>
      <line x1="260" y1="35" x2="276" y2="35" stroke="#4285f4" strokeWidth="1.5" markerEnd="url(#gcp-q4-b)" />
      <rect x="276" y="20" width="72" height="30" rx="2" fill="rgba(66,133,244,0.08)" stroke="rgba(66,133,244,0.2)" strokeWidth="1" />
      <text x="312" y="33" textAnchor="middle" fontSize="7.5" fill="#4285f4" fontWeight="700">
        IAP
      </text>
      <text x="312" y="43" textAnchor="middle" fontSize="7" fill="#64748b">
        Google OIDC
      </text>
      <line x1="348" y1="35" x2="364" y2="35" stroke="#4285f4" strokeWidth="1.5" markerEnd="url(#gcp-q4-b)" />
      <rect x="364" y="20" width="72" height="30" rx="2" fill="rgba(66,133,244,0.08)" stroke="rgba(66,133,244,0.2)" strokeWidth="1" />
      <text x="400" y="33" textAnchor="middle" fontSize="7.5" fill="#4285f4" fontWeight="700">
        Backend + NEG
      </text>
      <text x="400" y="43" textAnchor="middle" fontSize="7" fill="#64748b">
        pod IP
      </text>
      <line x1="436" y1="35" x2="452" y2="35" stroke="#4285f4" strokeWidth="1.5" markerEnd="url(#gcp-q4-b)" />
      <rect x="452" y="20" width="80" height="30" rx="2" fill="rgba(52,168,83,0.08)" stroke="rgba(52,168,83,0.25)" strokeWidth="1.2" />
      <text x="492" y="33" textAnchor="middle" fontSize="7.5" fill="#34a853">
        GKE Pod
      </text>
      <text x="492" y="43" textAnchor="middle" fontSize="7" fill="#64748b">
        private IP
      </text>
      <text x="548" y="35" fontSize="7" fill="#64748b">
        vs AWS: ALB → LBC → ClusterIP → Pod
      </text>
      <text x="8" y="76" fontSize="7.5" fill="#8b5cf6" fontWeight="700">
        Internal (svc → svc):
      </text>
      <text x="90" y="90" fontSize="7" fill="#8fa3bf">
        Pod A → Service ClusterIP → Pod B (kube-proxy / eBPF). NetworkPolicy: deny-all, allow explicit.
      </text>
    </svg>
  );
}
