/** Single vs Multi-Account blast radius — port từ gitops-eks-portfolio.html */
export function AwsLandingZoneBlastSvg() {
  return (
    <svg
      viewBox="0 0 860 310"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full max-w-[min(860px,100%)] block"
      style={{ fontFamily: "var(--font-wiki-mono), ui-monospace, monospace" }}
      role="img"
      aria-label="Single account vs multi-account blast radius"
    >
      <title>AWS Landing Zone — blast radius comparison</title>
<defs>
        <marker id="aws-lz-lz-r" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto"><polygon points="0 0,7 2.5,0 5" fill="#ef4444"/></marker>
        <marker id="aws-lz-lz-g" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto"><polygon points="0 0,7 2.5,0 5" fill="#00ff88"/></marker>
      </defs>
      
      <text x="20" y="16" fontSize="11" fontWeight="700" fill="#ef4444">❌ Single Account</text>
      <rect x="20" y="24" width="360" height="262" rx="10" fill="rgba(239,68,68,0.04)" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="6,3"/>
      <text x="36" y="42" fontSize="7.5" fill="#475569">AWS Account (shared DEV+PROD)</text>
      
      <rect x="36" y="50" width="150" height="100" rx="6" fill="rgba(59,130,246,0.06)" stroke="#3b82f6" strokeWidth="1" strokeDasharray="3,2"/>
      <text x="48" y="66" fontSize="8" fontWeight="700" fill="#3b82f6">DEV VPC 10.1.0.0/16</text>
      <rect x="48" y="74" width="58" height="22" rx="3" fill="rgba(59,130,246,0.1)" stroke="rgba(59,130,246,0.3)" strokeWidth="1"/>
      <text x="77" y="89" textAnchor="middle" fontSize="7.5" fill="#93c5fd">EKS dev</text>
      <rect x="116" y="74" width="58" height="22" rx="3" fill="rgba(59,130,246,0.1)" stroke="rgba(59,130,246,0.3)" strokeWidth="1"/>
      <text x="145" y="89" textAnchor="middle" fontSize="7.5" fill="#93c5fd">RDS dev</text>
      <rect x="48" y="104" width="126" height="16" rx="3" fill="rgba(239,68,68,0.08)" stroke="rgba(239,68,68,0.2)" strokeWidth="1"/>
      <text x="111" y="115" textAnchor="middle" fontSize="7" fill="#f87171">IAM: shared namespace</text>
      <rect x="48" y="126" width="126" height="16" rx="3" fill="rgba(239,68,68,0.08)" stroke="rgba(239,68,68,0.2)" strokeWidth="1"/>
      <text x="111" y="137" textAnchor="middle" fontSize="7" fill="#f87171">quotas shared w/ prod</text>
      
      <rect x="198" y="50" width="166" height="100" rx="6" fill="rgba(139,92,246,0.06)" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="3,2"/>
      <text x="210" y="66" fontSize="8" fontWeight="700" fill="#8b5cf6">PROD VPC 10.0.0.0/16</text>
      <rect x="210" y="74" width="58" height="22" rx="3" fill="rgba(139,92,246,0.1)" stroke="rgba(139,92,246,0.3)" strokeWidth="1"/>
      <text x="239" y="89" textAnchor="middle" fontSize="7.5" fill="#c4b5fd">EKS prod</text>
      <rect x="280" y="74" width="68" height="22" rx="3" fill="rgba(139,92,246,0.1)" stroke="rgba(139,92,246,0.3)" strokeWidth="1"/>
      <text x="314" y="89" textAnchor="middle" fontSize="7.5" fill="#c4b5fd">RDS prod</text>
      <rect x="210" y="104" width="138" height="16" rx="3" fill="rgba(239,68,68,0.08)" stroke="rgba(239,68,68,0.2)" strokeWidth="1"/>
      <text x="279" y="115" textAnchor="middle" fontSize="7" fill="#f87171">same IAM namespace as dev!</text>
      
      <rect x="36" y="164" width="328" height="38" rx="5" fill="rgba(255,255,255,0.02)" stroke="#1e293b" strokeWidth="1"/>
      <text x="200" y="179" textAnchor="middle" fontSize="7.5" fill="#64748b">Shared: CloudTrail · AWS Config · Cost Explorer · Service Quotas</text>
      <text x="200" y="193" textAnchor="middle" fontSize="7.5" fill="#475569">S3 buckets · KMS keys · IAM roles — ALL visible to each other</text>
      
      <rect x="36" y="214" width="328" height="36" rx="5" fill="rgba(239,68,68,0.08)" stroke="rgba(239,68,68,0.3)" strokeWidth="1"/>
      <text x="200" y="230" textAnchor="middle" fontSize="8" fontWeight="700" fill="#f87171">💥 Blast Radius = Toàn bộ account</text>
      <text x="200" y="244" textAnchor="middle" fontSize="7.5" fill="#f87171">1 IAM role bị compromise → access vào PROD VPC</text>
      
      <line x1="430" y1="14" x2="430" y2="296" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="5,4"/>
      
      <text x="450" y="16" fontSize="11" fontWeight="700" fill="#00ff88">✅ Multi-Account</text>
      <rect x="450" y="24" width="390" height="262" rx="10" fill="rgba(0,255,136,0.02)" stroke="#00ff88" strokeWidth="1.5"/>
      <text x="466" y="42" fontSize="7.5" fill="#475569">AWS Organizations</text>
      
      <rect x="466" y="50" width="172" height="148" rx="7" fill="rgba(59,130,246,0.06)" stroke="#3b82f6" strokeWidth="1"/>
      <text x="478" y="67" fontSize="8" fontWeight="700" fill="#3b82f6">DEV Account</text>
      <text x="478" y="79" fontSize="7" fill="#475569">ID: 111122223333</text>
      <rect x="478" y="86" width="148" height="22" rx="3" fill="rgba(59,130,246,0.08)" stroke="rgba(59,130,246,0.2)" strokeWidth="1"/>
      <text x="552" y="101" textAnchor="middle" fontSize="7.5" fill="#93c5fd">EKS dev + VPC 10.1.0.0/16</text>
      <rect x="478" y="116" width="148" height="16" rx="3" fill="rgba(0,255,136,0.07)" stroke="rgba(0,255,136,0.2)" strokeWidth="1"/>
      <text x="552" y="127" textAnchor="middle" fontSize="7" fill="#86efac">own IAM namespace</text>
      <rect x="478" y="138" width="148" height="16" rx="3" fill="rgba(0,255,136,0.07)" stroke="rgba(0,255,136,0.2)" strokeWidth="1"/>
      <text x="552" y="149" textAnchor="middle" fontSize="7" fill="#86efac">own service quotas</text>
      <rect x="478" y="160" width="148" height="16" rx="3" fill="rgba(0,255,136,0.07)" stroke="rgba(0,255,136,0.2)" strokeWidth="1"/>
      <text x="552" y="171" textAnchor="middle" fontSize="7" fill="#86efac">SCP: allow dev actions only</text>
      <rect x="478" y="182" width="148" height="10" rx="2" fill="rgba(255,214,10,0.1)" stroke="rgba(255,214,10,0.3)" strokeWidth="1"/>
      <text x="552" y="190" textAnchor="middle" fontSize="6.5" fill="#fcd34d">📍 project hiện tại của Duy</text>
      
      <line x1="650" y1="50" x2="650" y2="202" stroke="#334155" strokeWidth="2" strokeDasharray="3,3"/>
      <text x="649" y="130" textAnchor="middle" fontSize="7" fill="#334155" writingMode="tb">ACCOUNT BOUNDARY</text>
      
      <rect x="656" y="50" width="168" height="148" rx="7" fill="rgba(139,92,246,0.06)" stroke="#8b5cf6" strokeWidth="1"/>
      <text x="668" y="67" fontSize="8" fontWeight="700" fill="#8b5cf6">PROD Account</text>
      <text x="668" y="79" fontSize="7" fill="#475569">ID: 444455556666</text>
      <rect x="668" y="86" width="148" height="22" rx="3" fill="rgba(139,92,246,0.08)" stroke="rgba(139,92,246,0.2)" strokeWidth="1"/>
      <text x="742" y="101" textAnchor="middle" fontSize="7.5" fill="#c4b5fd">EKS prod + VPC 10.0.0.0/16</text>
      <rect x="668" y="116" width="148" height="16" rx="3" fill="rgba(0,255,136,0.07)" stroke="rgba(0,255,136,0.2)" strokeWidth="1"/>
      <text x="742" y="127" textAnchor="middle" fontSize="7" fill="#86efac">own IAM namespace</text>
      <rect x="668" y="138" width="148" height="16" rx="3" fill="rgba(0,255,136,0.07)" stroke="rgba(0,255,136,0.2)" strokeWidth="1"/>
      <text x="742" y="149" textAnchor="middle" fontSize="7" fill="#86efac">own service quotas</text>
      <rect x="668" y="160" width="148" height="16" rx="3" fill="rgba(239,68,68,0.08)" stroke="rgba(239,68,68,0.2)" strokeWidth="1"/>
      <text x="742" y="171" textAnchor="middle" fontSize="7" fill="#f87171">SCP: deny delete*, MFA req</text>
      
      <rect x="466" y="214" width="358" height="36" rx="5" fill="rgba(0,255,136,0.05)" stroke="rgba(0,255,136,0.2)" strokeWidth="1"/>
      <text x="645" y="230" textAnchor="middle" fontSize="8" fontWeight="700" fill="#00ff88">✅ Blast Radius = DEV Account only</text>
      <text x="645" y="244" textAnchor="middle" fontSize="7.5" fill="#86efac">Compromised DEV IAM role không thể access PROD account</text>
    </svg>
  );
}
