/** Interview Q2 — PSC vs Peering vs Shared VPC (wiki parity). */
export function GcpInterviewQ2CompareSvg() {
  return (
    <svg
      viewBox="0 0 860 190"
      xmlns="http://www.w3.org/2000/svg"
      className="gcp-wiki-svg gcp-interview-q2-svg h-auto w-full max-w-[min(860px,100%)] block"
      style={{ fontFamily: "var(--font-wiki-mono), ui-monospace, monospace" }}
      role="img"
      aria-label="PSC versus VPC peering versus Shared VPC"
    >
      <title>PSC vs peering vs Shared VPC</title>
        <defs>
          <marker id="gcp-iq2-b" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto"><polygon points="0 0,6 2.5,0 5" fill="#4285f4"/></marker>
          <marker id="gcp-iq2-g" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto"><polygon points="0 0,6 2.5,0 5" fill="#34a853"/></marker>
          <marker id="gcp-iq2-p" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto"><polygon points="0 0,6 2.5,0 5" fill="#8b5cf6"/></marker>
        </defs>
        
        <rect x="8" y="8" width="256" height="176" rx="4" fill="rgba(139,92,246,0.05)" stroke="rgba(139,92,246,0.25)" strokeWidth="1.5"/>
        <text x="136" y="26" textAnchor="middle" fontSize="8.5" fill="#8b5cf6" fontWeight="700">Private Service Connect</text>
        <text x="136" y="38" textAnchor="middle" fontSize="7" fill="#64748b">1 service → N consumers, CIDR overlap OK</text>
        <rect x="16" y="46" width="74" height="30" rx="2" fill="rgba(139,92,246,0.08)" stroke="rgba(139,92,246,0.2)" strokeWidth="1"/>
        <text x="53" y="64" textAnchor="middle" fontSize="7" fill="#8b5cf6">Consumer A</text>
        <rect x="16" y="84" width="74" height="30" rx="2" fill="rgba(139,92,246,0.08)" stroke="rgba(139,92,246,0.2)" strokeWidth="1"/>
        <text x="53" y="102" textAnchor="middle" fontSize="7" fill="#8b5cf6">Consumer B</text>
        <text x="53" y="113" textAnchor="middle" fontSize="6.5" fill="#64748b">diff account OK</text>
        <rect x="16" y="122" width="74" height="30" rx="2" fill="rgba(139,92,246,0.06)" stroke="rgba(139,92,246,0.12)" strokeWidth="1"/>
        <text x="53" y="140" textAnchor="middle" fontSize="7" fill="#8b5cf6">Consumer C</text>
        <line x1="90" y1="61" x2="140" y2="97" stroke="#8b5cf6" strokeWidth="1.5" markerEnd="url(#gcp-iq2-p)"/>
        <line x1="90" y1="99" x2="140" y2="99" stroke="#8b5cf6" strokeWidth="1.5" markerEnd="url(#gcp-iq2-p)"/>
        <line x1="90" y1="137" x2="140" y2="102" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="3,2" markerEnd="url(#gcp-iq2-p)"/>
        <rect x="140" y="74" width="112" height="50" rx="3" fill="rgba(139,92,246,0.1)" stroke="#8b5cf6" strokeWidth="1.5"/>
        <text x="196" y="91" textAnchor="middle" fontSize="7.5" fill="#8b5cf6" fontWeight="700">Producer VPC</text>
        <text x="196" y="104" textAnchor="middle" fontSize="7" fill="#64748b">NEG/ILB endpoint</text>
        <text x="196" y="116" textAnchor="middle" fontSize="7" fill="#64748b">forwarding rule</text>
        <text x="16" y="168" fontSize="7" fill="#8b5cf6">✅ expose 1 service, CIDR overlap OK</text>
        <text x="16" y="180" fontSize="7" fill="#64748b">✅ managed service (CloudSQL, Redis)</text>
        
        <rect x="272" y="8" width="256" height="176" rx="4" fill="rgba(66,133,244,0.05)" stroke="rgba(66,133,244,0.2)" strokeWidth="1.5"/>
        <text x="400" y="26" textAnchor="middle" fontSize="8.5" fill="#4285f4" fontWeight="700">VPC Peering</text>
        <text x="400" y="38" textAnchor="middle" fontSize="7" fill="#64748b">2 VPC full routing, NOT transitive</text>
        <rect x="280" y="50" width="90" height="50" rx="3" fill="rgba(66,133,244,0.08)" stroke="rgba(66,133,244,0.2)" strokeWidth="1"/>
        <text x="325" y="70" textAnchor="middle" fontSize="7.5" fill="#4285f4" fontWeight="700">VPC A</text>
        <text x="325" y="82" textAnchor="middle" fontSize="7" fill="#64748b">10.0.0.0/16</text>
        <text x="325" y="94" textAnchor="middle" fontSize="7" fill="#64748b">project X</text>
        <rect x="390" y="50" width="90" height="50" rx="3" fill="rgba(66,133,244,0.08)" stroke="rgba(66,133,244,0.2)" strokeWidth="1"/>
        <text x="435" y="70" textAnchor="middle" fontSize="7.5" fill="#4285f4" fontWeight="700">VPC B</text>
        <text x="435" y="82" textAnchor="middle" fontSize="7" fill="#64748b">10.1.0.0/16</text>
        <text x="435" y="94" textAnchor="middle" fontSize="7" fill="#64748b">project Y</text>
        <line x1="370" y1="75" x2="390" y2="75" stroke="#4285f4" strokeWidth="1.5" markerEnd="url(#gcp-iq2-b)"/>
        <line x1="390" y1="80" x2="370" y2="80" stroke="#4285f4" strokeWidth="1.5" markerEnd="url(#gcp-iq2-b)"/>
        <rect x="280" y="114" width="200" height="30" rx="2" fill="rgba(234,67,53,0.06)" stroke="rgba(234,67,53,0.15)" strokeWidth="1"/>
        <text x="380" y="127" textAnchor="middle" fontSize="7" fill="#ea4335">⚠ VPC C không reach VPC A qua B</text>
        <text x="380" y="138" textAnchor="middle" fontSize="7" fill="#64748b">(non-transitive!)</text>
        <text x="280" y="160" fontSize="7" fill="#4285f4">✅ 2 VPC full mesh, same region</text>
        <text x="280" y="172" fontSize="7" fill="#ea4335">❌ N VPCs = N² peerings, CIDR no overlap</text>
        <text x="280" y="184" fontSize="7" fill="#ea4335">❌ Không scale được (prefer Shared VPC)</text>
        
        <rect x="536" y="8" width="316" height="176" rx="4" fill="rgba(52,168,83,0.05)" stroke="rgba(52,168,83,0.25)" strokeWidth="2"/>
        <text x="694" y="26" textAnchor="middle" fontSize="8.5" fill="#34a853" fontWeight="700">Shared VPC ⭐ (project này dùng)</text>
        <text x="694" y="38" textAnchor="middle" fontSize="7" fill="#64748b">1 host VPC, N service projects share subnets</text>
        <rect x="544" y="46" width="300" height="28" rx="2" fill="rgba(0,188,212,0.08)" stroke="rgba(0,188,212,0.2)" strokeWidth="1.2"/>
        <text x="694" y="58" textAnchor="middle" fontSize="7.5" fill="#00bcd4" fontWeight="700">Host Project: prj-prod-net (owns subnets)</text>
        <text x="694" y="66" textAnchor="middle" fontSize="7" fill="#64748b">subnet-app 10.10.0.0/20  ·  subnet-data 10.10.16.0/20</text>
        <rect x="544" y="82" width="88" height="36" rx="2" fill="rgba(52,168,83,0.08)" stroke="rgba(52,168,83,0.2)" strokeWidth="1"/>
        <text x="588" y="97" textAnchor="middle" fontSize="7" fill="#34a853" fontWeight="700">prj-prod-app</text>
        <text x="588" y="108" textAnchor="middle" fontSize="7" fill="#64748b">GKE · Cloud Run</text>
        <rect x="642" y="82" width="88" height="36" rx="2" fill="rgba(52,168,83,0.08)" stroke="rgba(52,168,83,0.2)" strokeWidth="1"/>
        <text x="686" y="97" textAnchor="middle" fontSize="7" fill="#34a853" fontWeight="700">prj-prod-data</text>
        <text x="686" y="108" textAnchor="middle" fontSize="7" fill="#64748b">Cloud SQL · Redis</text>
        <rect x="740" y="82" width="96" height="36" rx="2" fill="rgba(52,168,83,0.06)" stroke="rgba(52,168,83,0.15)" strokeWidth="1"/>
        <text x="788" y="97" textAnchor="middle" fontSize="7" fill="#34a853" fontWeight="700">prj-prod-platform</text>
        <text x="788" y="108" textAnchor="middle" fontSize="7" fill="#64748b">CI/CD · Registry</text>
        <line x1="588" y1="74" x2="588" y2="82" stroke="#34a853" strokeWidth="1.2" markerEnd="url(#gcp-iq2-g)"/>
        <line x1="686" y1="74" x2="686" y2="82" stroke="#34a853" strokeWidth="1.2" markerEnd="url(#gcp-iq2-g)"/>
        <line x1="788" y1="74" x2="788" y2="82" stroke="#34a853" strokeWidth="1.2" markerEnd="url(#gcp-iq2-g)"/>
        <text x="544" y="136" fontSize="7" fill="#34a853">✅ Centralized firewall (host project controls)</text>
        <text x="544" y="148" fontSize="7" fill="#34a853">✅ Shared Interconnect / Cloud NAT</text>
        <text x="544" y="160" fontSize="7" fill="#34a853">✅ Org Policy restrict subnets per folder</text>
        <text x="544" y="172" fontSize="7" fill="#ea4335">❌ Không dùng nếu need cross-org isolation hoàn toàn</text>
        <text x="544" y="184" fontSize="7" fill="#64748b">❌ Service project workloads dùng host VPC (coupling)</text>
      
    </svg>
  );
}
