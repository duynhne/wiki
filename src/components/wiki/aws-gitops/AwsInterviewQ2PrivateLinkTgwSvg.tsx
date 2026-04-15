/** Interview Q2 — PrivateLink vs Transit Gateway (wiki parity). */
export function AwsInterviewQ2PrivateLinkTgwSvg() {
  return (
    <svg
      viewBox="0 0 860 200"
      xmlns="http://www.w3.org/2000/svg"
      className="wiki-aws-gitops-svg aws-interview-q2-pl-tgw-svg h-auto w-full max-w-[min(860px,100%)] block"
      style={{ fontFamily: "var(--font-wiki-mono), ui-monospace, monospace" }}
      role="img"
      aria-label="PrivateLink versus Transit Gateway"
    >
      <title>PrivateLink vs Transit Gateway</title>
        <defs>
          <marker id="aws-iq2-p" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto"><polygon points="0 0,6 2.5,0 5" fill="#8b5cf6"/></marker>
          <marker id="aws-iq2-c" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto"><polygon points="0 0,6 2.5,0 5" fill="#06b6d4"/></marker>
        </defs>
        
        <rect x="8" y="8" width="420" height="184" rx="4" fill="rgba(139,92,246,0.05)" stroke="rgba(139,92,246,0.25)" strokeWidth="1.5"/>
        <text x="218" y="26" textAnchor="middle" fontSize="8.5" fill="#a78bfa" fontWeight="700">AWS PrivateLink — 1 service, N consumers</text>
        <rect x="16" y="34" width="90" height="50" rx="3" fill="rgba(139,92,246,0.08)" stroke="rgba(139,92,246,0.2)" strokeWidth="1"/>
        <text x="61" y="52" textAnchor="middle" fontSize="7.5" fill="#a78bfa" fontWeight="700">Consumer VPC A</text>
        <text x="61" y="66" textAnchor="middle" fontSize="7" fill="#8fa3bf">VPC Endpoint</text>
        <text x="61" y="78" textAnchor="middle" fontSize="7" fill="#8fa3bf">(Interface type)</text>
        <rect x="16" y="92" width="90" height="50" rx="3" fill="rgba(139,92,246,0.08)" stroke="rgba(139,92,246,0.2)" strokeWidth="1"/>
        <text x="61" y="110" textAnchor="middle" fontSize="7.5" fill="#a78bfa" fontWeight="700">Consumer VPC B</text>
        <text x="61" y="124" textAnchor="middle" fontSize="7" fill="#8fa3bf">VPC Endpoint</text>
        <text x="61" y="136" textAnchor="middle" fontSize="7" fill="#8fa3bf">(can overlap CIDR)</text>
        <rect x="16" y="150" width="90" height="34" rx="3" fill="rgba(139,92,246,0.05)" stroke="rgba(139,92,246,0.12)" strokeWidth="1"/>
        <text x="61" y="165" textAnchor="middle" fontSize="7.5" fill="#a78bfa">Consumer VPC C</text>
        <text x="61" y="177" textAnchor="middle" fontSize="7" fill="#8fa3bf">AWS account B</text>
        <line x1="106" y1="59" x2="186" y2="100" stroke="#8b5cf6" strokeWidth="1.5" markerEnd="url(#aws-iq2-p)"/>
        <line x1="106" y1="117" x2="186" y2="100" stroke="#8b5cf6" strokeWidth="1.5" markerEnd="url(#aws-iq2-p)"/>
        <line x1="106" y1="167" x2="186" y2="105" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="3,2" markerEnd="url(#aws-iq2-p)"/>
        <rect x="186" y="74" width="110" height="52" rx="3" fill="rgba(139,92,246,0.1)" stroke="#8b5cf6" strokeWidth="1.5"/>
        <text x="241" y="92" textAnchor="middle" fontSize="7.5" fill="#a78bfa" fontWeight="700">Provider VPC</text>
        <text x="241" y="106" textAnchor="middle" fontSize="7" fill="#8fa3bf">NLB + Endpoint Service</text>
        <text x="241" y="118" textAnchor="middle" fontSize="7" fill="#8fa3bf">(e.g. internal API)</text>
        <text x="310" y="40" fontSize="7.5" fill="#a78bfa" fontWeight="700">✅ Dùng khi:</text>
        <text x="310" y="54" fontSize="7" fill="#8fa3bf">• Expose 1 service cho nhiều VPC/account</text>
        <text x="310" y="66" fontSize="7" fill="#8fa3bf">• CIDR overlap OK (chỉ expose service port)</text>
        <text x="310" y="78" fontSize="7" fill="#8fa3bf">• SaaS provider model</text>
        <text x="310" y="90" fontSize="7" fill="#8fa3bf">• Không cần full routing</text>
        <text x="310" y="106" fontSize="7.5" fill="#ef4444" fontWeight="700">❌ Không dùng khi:</text>
        <text x="310" y="120" fontSize="7" fill="#8fa3bf">• Cần nhiều services 2 chiều</text>
        <text x="310" y="132" fontSize="7" fill="#8fa3bf">• Cần pod-to-pod full mesh</text>
        <text x="310" y="160" fontSize="7.5" fill="#00ff88" fontWeight="700">Project dùng:</text>
        <text x="310" y="174" fontSize="7" fill="#8fa3bf">VPC Endpoints cho S3, ECR, STS</text>
        <text x="310" y="186" fontSize="7" fill="#8fa3bf">tiết kiệm NAT GW cost</text>
        
        <rect x="438" y="8" width="414" height="184" rx="4" fill="rgba(6,182,212,0.05)" stroke="rgba(6,182,212,0.2)" strokeWidth="1.5"/>
        <text x="645" y="26" textAnchor="middle" fontSize="8.5" fill="#22d3ee" fontWeight="700">Transit Gateway — hub-and-spoke full routing</text>
        <rect x="446" y="34" width="74" height="34" rx="3" fill="rgba(6,182,212,0.08)" stroke="rgba(6,182,212,0.2)" strokeWidth="1"/>
        <text x="483" y="52" textAnchor="middle" fontSize="7" fill="#22d3ee">VPC dev</text>
        <text x="483" y="63" textAnchor="middle" fontSize="7" fill="#64748b">10.1.0.0/16</text>
        <rect x="446" y="78" width="74" height="34" rx="3" fill="rgba(6,182,212,0.08)" stroke="rgba(6,182,212,0.2)" strokeWidth="1"/>
        <text x="483" y="96" textAnchor="middle" fontSize="7" fill="#22d3ee">VPC staging</text>
        <text x="483" y="107" textAnchor="middle" fontSize="7" fill="#64748b">10.2.0.0/16</text>
        <rect x="446" y="122" width="74" height="34" rx="3" fill="rgba(6,182,212,0.08)" stroke="rgba(6,182,212,0.2)" strokeWidth="1"/>
        <text x="483" y="140" textAnchor="middle" fontSize="7" fill="#22d3ee">VPC prod</text>
        <text x="483" y="151" textAnchor="middle" fontSize="7" fill="#64748b">10.0.0.0/16</text>
        <rect x="446" y="164" width="74" height="22" rx="3" fill="rgba(6,182,212,0.06)" stroke="rgba(6,182,212,0.12)" strokeWidth="1"/>
        <text x="483" y="178" textAnchor="middle" fontSize="7" fill="#22d3ee">On-Prem VPN</text>
        <line x1="520" y1="51" x2="554" y2="98" stroke="#06b6d4" strokeWidth="1.5" markerEnd="url(#aws-iq2-c)"/>
        <line x1="520" y1="95" x2="554" y2="100" stroke="#06b6d4" strokeWidth="1.5" markerEnd="url(#aws-iq2-c)"/>
        <line x1="520" y1="139" x2="554" y2="103" stroke="#06b6d4" strokeWidth="1.5" markerEnd="url(#aws-iq2-c)"/>
        <line x1="520" y1="175" x2="554" y2="107" stroke="#06b6d4" strokeWidth="1" strokeDasharray="3,2" markerEnd="url(#aws-iq2-c)"/>
        <rect x="554" y="78" width="80" height="46" rx="3" fill="rgba(6,182,212,0.12)" stroke="#06b6d4" strokeWidth="2"/>
        <text x="594" y="98" textAnchor="middle" fontSize="8" fill="#22d3ee" fontWeight="700">TGW</text>
        <text x="594" y="113" textAnchor="middle" fontSize="7" fill="#8fa3bf">Route tables</text>
        <text x="594" y="124" textAnchor="middle" fontSize="7" fill="#8fa3bf">attachments</text>
        <text x="648" y="40" fontSize="7.5" fill="#22d3ee" fontWeight="700">✅ Dùng khi:</text>
        <text x="648" y="54" fontSize="7" fill="#8fa3bf">• N VPC cần nói chuyện với nhau</text>
        <text x="648" y="66" fontSize="7" fill="#8fa3bf">• Multi-account hub-and-spoke</text>
        <text x="648" y="78" fontSize="7" fill="#8fa3bf">• On-prem VPN/Direct Connect shared</text>
        <text x="648" y="90" fontSize="7" fill="#8fa3bf">• Centralized egress / inspection</text>
        <text x="648" y="106" fontSize="7.5" fill="#ef4444" fontWeight="700">❌ Không dùng khi:</text>
        <text x="648" y="120" fontSize="7" fill="#8fa3bf">• Chỉ expose 1 service (dùng PrivateLink)</text>
        <text x="648" y="132" fontSize="7" fill="#8fa3bf">• CIDR overlap giữa các VPC</text>
        <text x="648" y="158" fontSize="7.5" fill="#00ff88" fontWeight="700">Cost:</text>
        <text x="648" y="172" fontSize="7" fill="#8fa3bf">$0.05/attachment-hour + $0.02/GB</text>
        <text x="648" y="184" fontSize="7" fill="#8fa3bf">≈ $36/tháng per VPC attachment</text>
      
    </svg>
  );
}
