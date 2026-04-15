/** PROD VPC 3-AZ — port từ gitops-eks-portfolio.html; marker id prefix aws-vpc- */
export function AwsProdVpcThreeAzSvg() {
  return (
    <svg
      viewBox="0 0 960 720"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full max-w-[min(960px,100%)] block"
      style={{ fontFamily: "var(--font-wiki-mono), ui-monospace, monospace" }}
      role="img"
      aria-label="PROD VPC full topology 3-AZ us-east-2"
    >
      <title>PROD VPC — 10.0.0.0/16</title>

      <defs>
        <marker id="aws-vpc-arr-blue"   markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto"><polygon points="0 0,7 2.5,0 5" fill="#3b82f6"/></marker>
        <marker id="aws-vpc-arr-green"  markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto"><polygon points="0 0,7 2.5,0 5" fill="#00ff88"/></marker>
        <marker id="aws-vpc-arr-orange" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto"><polygon points="0 0,7 2.5,0 5" fill="#f59e0b"/></marker>
        <marker id="aws-vpc-arr-purple" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto"><polygon points="0 0,7 2.5,0 5" fill="#8b5cf6"/></marker>
      </defs>

      
      <rect x="380" y="6" width="200" height="34" rx="8" fill="rgba(239,68,68,0.12)" stroke="#ef4444" strokeWidth="1.5"/>
      <text x="480" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="#f87171">🌐 Internet</text>
      <text x="480" y="33" textAnchor="middle" fontSize="9" fill="#94a3b8">Users / GitHub Actions OIDC</text>

      
      <rect x="392" y="50" width="176" height="26" rx="6" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" strokeWidth="1.5"/>
      <text x="480" y="62" textAnchor="middle" fontSize="10" fontWeight="700" fill="#60a5fa">Internet Gateway (IGW)</text>
      <text x="480" y="72" textAnchor="middle" fontSize="8" fill="#94a3b8">attached to VPC</text>
      <line x1="480" y1="40" x2="480" y2="50" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#aws-vpc-arr-blue)"/>

      
      <rect x="8" y="86" width="944" height="610" rx="12" fill="rgba(16,185,129,0.03)" stroke="#10b981" strokeWidth="1.5" strokeDasharray="6,3"/>
      <text x="24" y="104" fontSize="10" fontWeight="700" fill="#34d399">AWS VPC — 10.0.0.0/16 (PROD)</text>
      <text x="24" y="116" fontSize="8" fill="#64748b">us-east-2  ·  3 AZs  ·  DNS hostnames: enabled  ·  EKS API: private-only  ·  /16 = 65536 IPs</text>

      

      
      
      <rect x="16" y="126" width="298" height="178" rx="7" fill="rgba(59,130,246,0.05)" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4,2"/>
      <text x="28" y="142" fontSize="8.5" fontWeight="700" fill="#60a5fa">PUBLIC  10.0.1.0/24</text>
      <text x="28" y="153" fontSize="7.5" fill="#64748b">us-east-2a · map_public_ip: true · 251 usable IPs</text>
      <rect x="28" y="160" width="112" height="40" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" strokeWidth="1"/>
      <text x="84" y="176" textAnchor="middle" fontSize="9" fontWeight="700" fill="#93c5fd">⚖️ ALB</text>
      <text x="84" y="188" textAnchor="middle" fontSize="7.5" fill="#94a3b8">:443 HTTPS · Cross-AZ</text>
      <text x="84" y="197" textAnchor="middle" fontSize="7" fill="#475569">node: alb-sg → 8080</text>
      <rect x="152" y="160" width="148" height="40" rx="5" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" strokeWidth="1"/>
      <text x="226" y="176" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fbbf24">🔀 NAT GW-a</text>
      <text x="226" y="188" textAnchor="middle" fontSize="7.5" fill="#94a3b8">EIP: 1.2.3.4</text>
      <text x="226" y="197" textAnchor="middle" fontSize="7" fill="#475569">private → internet</text>
      <rect x="28" y="208" width="272" height="42" rx="4" fill="rgba(255,255,255,0.03)" stroke="#1e293b" strokeWidth="1"/>
      <text x="40" y="222" fontSize="7.5" fontWeight="700" fill="#64748b">RT: public-a</text>
      <text x="40" y="234" fontSize="7.5" fill="#475569">0.0.0.0/0 → IGW  ·  s3-prefix → S3 GW EP</text>
      <text x="40" y="246" fontSize="7.5" fill="#475569">Tag: kubernetes.io/role/elb=1</text>

      
      <rect x="16" y="314" width="298" height="240" rx="7" fill="rgba(139,92,246,0.04)" stroke="#7c3aed" strokeWidth="1" strokeDasharray="4,2"/>
      <text x="28" y="330" fontSize="8.5" fontWeight="700" fill="#a78bfa">PRIVATE  10.0.11.0/24</text>
      <text x="28" y="341" fontSize="7.5" fill="#64748b">us-east-2a · no public IP · workers + pods</text>
      <rect x="28" y="348" width="272" height="86" rx="5" fill="rgba(30,41,59,0.7)" stroke="#334155" strokeWidth="1"/>
      <text x="40" y="363" fontSize="8.5" fontWeight="700" fill="#cbd5e1">⚙️ Worker Node  t3.medium</text>
      <text x="40" y="374" fontSize="7.5" fill="#64748b">AL2023 · max 17 pods · Karpenter SPOT</text>
      <rect x="40" y="380" width="62" height="20" rx="3" fill="rgba(0,255,136,0.1)" stroke="rgba(0,255,136,0.3)" strokeWidth="1"/>
      <text x="71" y="394" textAnchor="middle" fontSize="7.5" fill="#00ff88">go-api</text>
      <rect x="112" y="380" width="58" height="20" rx="3" fill="rgba(6,182,212,0.1)" stroke="rgba(6,182,212,0.3)" strokeWidth="1"/>
      <text x="141" y="394" textAnchor="middle" fontSize="7.5" fill="#22d3ee">demo</text>
      <rect x="180" y="380" width="58" height="20" rx="3" fill="rgba(139,92,246,0.1)" stroke="rgba(139,92,246,0.3)" strokeWidth="1"/>
      <text x="209" y="394" textAnchor="middle" fontSize="7.5" fill="#a78bfa">flux</text>
      <rect x="248" y="380" width="42" height="20" rx="3" fill="rgba(245,158,11,0.1)" stroke="rgba(245,158,11,0.3)" strokeWidth="1"/>
      <text x="269" y="394" textAnchor="middle" fontSize="7.5" fill="#fbbf24">kyverno</text>
      <text x="40" y="428" fontSize="7.5" fill="#475569">SG: node-sg  ·  IRSA: eks.amazonaws.com SA annotation</text>
      <rect x="28" y="440" width="272" height="30" rx="4" fill="rgba(255,255,255,0.03)" stroke="#1e293b" strokeWidth="1"/>
      <text x="40" y="453" fontSize="7.5" fontWeight="700" fill="#64748b">RT: private-a</text>
      <text x="40" y="464" fontSize="7.5" fill="#475569">0.0.0.0/0 → NAT GW-a  ·  Tag: internal-elb=1</text>
      <rect x="28" y="478" width="272" height="30" rx="4" fill="rgba(6,182,212,0.07)" stroke="#0891b2" strokeWidth="1"/>
      <text x="40" y="493" fontSize="7.5" fontWeight="700" fill="#22d3ee">📁 EFS Mount Target AZ-a  10.0.11.x:2049</text>
      <text x="40" y="504" fontSize="7.5" fill="#475569">SG: efs-sg  ·  port 2049 NFS  ·  VPC EP: elasticfilesystem</text>

      
      <rect x="16" y="562" width="298" height="44" rx="6" fill="rgba(71,85,105,0.06)" stroke="#475569" strokeWidth="1" strokeDasharray="5,3"/>
      <text x="28" y="578" fontSize="8" fontWeight="700" fill="#64748b">SPARE  10.0.21.0/24  (Reserved)</text>
      <text x="28" y="590" fontSize="7.5" fill="#475569">Future: DB subnet / second node group / internal LB tier</text>
      <text x="272" y="590" textAnchor="middle" fontSize="7" fill="#334155">count = 0</text>

      
      <rect x="16" y="614" width="298" height="16" rx="3" fill="rgba(59,130,246,0.12)" stroke="rgba(59,130,246,0.25)" strokeWidth="1"/>
      <text x="165" y="625" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#60a5fa">AZ: us-east-2a</text>

      
      
      <rect x="322" y="126" width="298" height="178" rx="7" fill="rgba(59,130,246,0.05)" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4,2"/>
      <text x="334" y="142" fontSize="8.5" fontWeight="700" fill="#60a5fa">PUBLIC  10.0.2.0/24</text>
      <text x="334" y="153" fontSize="7.5" fill="#64748b">us-east-2b · map_public_ip: true · 251 usable IPs</text>
      <rect x="334" y="160" width="112" height="40" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" strokeWidth="1"/>
      <text x="390" y="176" textAnchor="middle" fontSize="9" fontWeight="700" fill="#93c5fd">⚖️ ALB</text>
      <text x="390" y="188" textAnchor="middle" fontSize="7.5" fill="#94a3b8">Cross-AZ targets</text>
      <text x="390" y="197" textAnchor="middle" fontSize="7" fill="#475569">failover AZ-b</text>
      <rect x="458" y="160" width="148" height="40" rx="5" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" strokeWidth="1"/>
      <text x="532" y="176" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fbbf24">🔀 NAT GW-b</text>
      <text x="532" y="188" textAnchor="middle" fontSize="7.5" fill="#94a3b8">EIP: 5.6.7.8</text>
      <text x="532" y="197" textAnchor="middle" fontSize="7" fill="#475569">private → internet</text>
      <rect x="334" y="208" width="272" height="42" rx="4" fill="rgba(255,255,255,0.03)" stroke="#1e293b" strokeWidth="1"/>
      <text x="346" y="222" fontSize="7.5" fontWeight="700" fill="#64748b">RT: public-b</text>
      <text x="346" y="234" fontSize="7.5" fill="#475569">0.0.0.0/0 → IGW  ·  s3-prefix → S3 GW EP</text>
      <text x="346" y="246" fontSize="7.5" fill="#475569">Tag: kubernetes.io/role/elb=1</text>

      
      <rect x="322" y="314" width="298" height="240" rx="7" fill="rgba(139,92,246,0.04)" stroke="#7c3aed" strokeWidth="1" strokeDasharray="4,2"/>
      <text x="334" y="330" fontSize="8.5" fontWeight="700" fill="#a78bfa">PRIVATE  10.0.12.0/24</text>
      <text x="334" y="341" fontSize="7.5" fill="#64748b">us-east-2b · no public IP · workers + pods</text>
      <rect x="334" y="348" width="272" height="86" rx="5" fill="rgba(30,41,59,0.7)" stroke="#334155" strokeWidth="1"/>
      <text x="346" y="363" fontSize="8.5" fontWeight="700" fill="#cbd5e1">⚙️ Worker Node  t3.medium</text>
      <text x="346" y="374" fontSize="7.5" fill="#64748b">AL2023 · max 17 pods · Karpenter SPOT</text>
      <rect x="346" y="380" width="62" height="20" rx="3" fill="rgba(0,255,136,0.1)" stroke="rgba(0,255,136,0.3)" strokeWidth="1"/>
      <text x="377" y="394" textAnchor="middle" fontSize="7.5" fill="#00ff88">api-app</text>
      <rect x="418" y="380" width="58" height="20" rx="3" fill="rgba(6,182,212,0.1)" stroke="rgba(6,182,212,0.3)" strokeWidth="1"/>
      <text x="447" y="394" textAnchor="middle" fontSize="7.5" fill="#22d3ee">karpenter</text>
      <rect x="486" y="380" width="58" height="20" rx="3" fill="rgba(139,92,246,0.1)" stroke="rgba(139,92,246,0.3)" strokeWidth="1"/>
      <text x="515" y="394" textAnchor="middle" fontSize="7.5" fill="#a78bfa">kyverno</text>
      <rect x="554" y="380" width="42" height="20" rx="3" fill="rgba(245,158,11,0.1)" stroke="rgba(245,158,11,0.3)" strokeWidth="1"/>
      <text x="575" y="394" textAnchor="middle" fontSize="7.5" fill="#fbbf24">eso</text>
      <text x="346" y="428" fontSize="7.5" fill="#475569">SG: node-sg  ·  IRSA: eks.amazonaws.com SA annotation</text>
      <rect x="334" y="440" width="272" height="30" rx="4" fill="rgba(255,255,255,0.03)" stroke="#1e293b" strokeWidth="1"/>
      <text x="346" y="453" fontSize="7.5" fontWeight="700" fill="#64748b">RT: private-b</text>
      <text x="346" y="464" fontSize="7.5" fill="#475569">0.0.0.0/0 → NAT GW-b  ·  Tag: internal-elb=1</text>
      <rect x="334" y="478" width="272" height="30" rx="4" fill="rgba(6,182,212,0.07)" stroke="#0891b2" strokeWidth="1"/>
      <text x="346" y="493" fontSize="7.5" fontWeight="700" fill="#22d3ee">📁 EFS Mount Target AZ-b  10.0.12.x:2049</text>
      <text x="346" y="504" fontSize="7.5" fill="#475569">SG: efs-sg  ·  port 2049 NFS  ·  VPC EP: elasticfilesystem</text>

      
      <rect x="322" y="562" width="298" height="44" rx="6" fill="rgba(71,85,105,0.06)" stroke="#475569" strokeWidth="1" strokeDasharray="5,3"/>
      <text x="334" y="578" fontSize="8" fontWeight="700" fill="#64748b">SPARE  10.0.22.0/24  (Reserved)</text>
      <text x="334" y="590" fontSize="7.5" fill="#475569">Future: RDS subnet / Redis / second workers tier</text>
      <text x="578" y="590" textAnchor="middle" fontSize="7" fill="#334155">count = 0</text>

      
      <rect x="322" y="614" width="298" height="16" rx="3" fill="rgba(59,130,246,0.12)" stroke="rgba(59,130,246,0.25)" strokeWidth="1"/>
      <text x="471" y="625" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#60a5fa">AZ: us-east-2b</text>

      
      
      <rect x="628" y="126" width="298" height="178" rx="7" fill="rgba(59,130,246,0.05)" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4,2"/>
      <text x="640" y="142" fontSize="8.5" fontWeight="700" fill="#60a5fa">PUBLIC  10.0.3.0/24</text>
      <text x="640" y="153" fontSize="7.5" fill="#64748b">us-east-2c · map_public_ip: true · 251 usable IPs</text>
      <rect x="640" y="160" width="112" height="40" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" strokeWidth="1"/>
      <text x="696" y="176" textAnchor="middle" fontSize="9" fontWeight="700" fill="#93c5fd">⚖️ ALB</text>
      <text x="696" y="188" textAnchor="middle" fontSize="7.5" fill="#94a3b8">Failover zone</text>
      <text x="696" y="197" textAnchor="middle" fontSize="7" fill="#475569">:443 HTTPS</text>
      <rect x="764" y="160" width="148" height="40" rx="5" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" strokeWidth="1"/>
      <text x="838" y="176" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fbbf24">🔀 NAT GW-c</text>
      <text x="838" y="188" textAnchor="middle" fontSize="7.5" fill="#94a3b8">EIP: 9.10.11.12</text>
      <text x="838" y="197" textAnchor="middle" fontSize="7" fill="#475569">private → internet</text>
      <rect x="640" y="208" width="272" height="42" rx="4" fill="rgba(255,255,255,0.03)" stroke="#1e293b" strokeWidth="1"/>
      <text x="652" y="222" fontSize="7.5" fontWeight="700" fill="#64748b">RT: public-c</text>
      <text x="652" y="234" fontSize="7.5" fill="#475569">0.0.0.0/0 → IGW  ·  s3-prefix → S3 GW EP</text>
      <text x="652" y="246" fontSize="7.5" fill="#475569">Tag: kubernetes.io/role/elb=1</text>

      
      <rect x="628" y="314" width="298" height="240" rx="7" fill="rgba(139,92,246,0.04)" stroke="#7c3aed" strokeWidth="1" strokeDasharray="4,2"/>
      <text x="640" y="330" fontSize="8.5" fontWeight="700" fill="#a78bfa">PRIVATE  10.0.13.0/24</text>
      <text x="640" y="341" fontSize="7.5" fill="#64748b">us-east-2c · no public IP · workers + pods</text>
      <rect x="640" y="348" width="272" height="86" rx="5" fill="rgba(30,41,59,0.7)" stroke="#334155" strokeWidth="1"/>
      <text x="652" y="363" fontSize="8.5" fontWeight="700" fill="#cbd5e1">⚙️ Worker Node  t3.medium</text>
      <text x="652" y="374" fontSize="7.5" fill="#64748b">AL2023 · max 17 pods · Karpenter SPOT</text>
      <rect x="652" y="380" width="62" height="20" rx="3" fill="rgba(0,255,136,0.1)" stroke="rgba(0,255,136,0.3)" strokeWidth="1"/>
      <text x="683" y="394" textAnchor="middle" fontSize="7.5" fill="#00ff88">go-api</text>
      <rect x="724" y="380" width="58" height="20" rx="3" fill="rgba(6,182,212,0.1)" stroke="rgba(6,182,212,0.3)" strokeWidth="1"/>
      <text x="753" y="394" textAnchor="middle" fontSize="7.5" fill="#22d3ee">demo</text>
      <rect x="792" y="380" width="58" height="20" rx="3" fill="rgba(139,92,246,0.1)" stroke="rgba(139,92,246,0.3)" strokeWidth="1"/>
      <text x="821" y="394" textAnchor="middle" fontSize="7.5" fill="#a78bfa">flux</text>
      <rect x="860" y="380" width="30" height="20" rx="3" fill="rgba(245,158,11,0.1)" stroke="rgba(245,158,11,0.3)" strokeWidth="1"/>
      <text x="875" y="394" textAnchor="middle" fontSize="7.5" fill="#fbbf24">…</text>
      <text x="652" y="428" fontSize="7.5" fill="#475569">SG: node-sg  ·  IRSA: eks.amazonaws.com SA annotation</text>
      <rect x="640" y="440" width="272" height="30" rx="4" fill="rgba(255,255,255,0.03)" stroke="#1e293b" strokeWidth="1"/>
      <text x="652" y="453" fontSize="7.5" fontWeight="700" fill="#64748b">RT: private-c</text>
      <text x="652" y="464" fontSize="7.5" fill="#475569">0.0.0.0/0 → NAT GW-c  ·  Tag: internal-elb=1</text>
      <rect x="640" y="478" width="272" height="30" rx="4" fill="rgba(6,182,212,0.07)" stroke="#0891b2" strokeWidth="1"/>
      <text x="652" y="493" fontSize="7.5" fontWeight="700" fill="#22d3ee">📁 EFS Mount Target AZ-c  10.0.13.x:2049</text>
      <text x="652" y="504" fontSize="7.5" fill="#475569">SG: efs-sg  ·  port 2049 NFS  ·  VPC EP: elasticfilesystem</text>

      
      <rect x="628" y="562" width="298" height="44" rx="6" fill="rgba(71,85,105,0.06)" stroke="#475569" strokeWidth="1" strokeDasharray="5,3"/>
      <text x="640" y="578" fontSize="8" fontWeight="700" fill="#64748b">SPARE  10.0.23.0/24  (Reserved)</text>
      <text x="640" y="590" fontSize="7.5" fill="#475569">Future: Analytics tier / isolated workload / staging-in-prod</text>
      <text x="884" y="590" textAnchor="middle" fontSize="7" fill="#334155">count = 0</text>

      
      <rect x="628" y="614" width="298" height="16" rx="3" fill="rgba(59,130,246,0.12)" stroke="rgba(59,130,246,0.25)" strokeWidth="1"/>
      <text x="777" y="625" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#60a5fa">AZ: us-east-2c</text>

      
      <rect x="16" y="638" width="920" height="50" rx="7" fill="rgba(99,102,241,0.06)" stroke="rgba(99,102,241,0.25)" strokeWidth="1"/>
      <text x="32" y="654" fontSize="8" fontWeight="700" fill="#818cf8">🔌 VPC Endpoints (Interface — ENI in each private subnet /AZ)</text>
      <text x="32" y="666" fontSize="7.5" fill="#64748b">.sts  ·  .ec2  ·  .eks  ·  .elasticfilesystem  ·  .secretsmanager  ·  .ssm  ·  .ssmmessages  ·  .ec2messages  ·  .elasticloadbalancing  ·  S3 Gateway (FREE)</text>
      <text x="32" y="678" fontSize="7.5" fill="#475569">vpce-sg: allow 443 from 10.0.11/12/13.0/24  ·  Private DNS: *.amazonaws.com → private IP  ·  Karpenter: AWS_ISOLATED_VPC=true</text>

      
      
      <line x1="450" y1="76" x2="165" y2="157" stroke="#3b82f6" strokeWidth="1.2" strokeDasharray="4,2" markerEnd="url(#aws-vpc-arr-blue)"/>
      <line x1="470" y1="76" x2="471" y2="157" stroke="#3b82f6" strokeWidth="1.2" strokeDasharray="4,2" markerEnd="url(#aws-vpc-arr-blue)"/>
      <line x1="510" y1="76" x2="777" y2="157" stroke="#3b82f6" strokeWidth="1.2" strokeDasharray="4,2" markerEnd="url(#aws-vpc-arr-blue)"/>
      
      <line x1="84"  y1="200" x2="84"  y2="344" stroke="#00ff88" strokeWidth="1.2" markerEnd="url(#aws-vpc-arr-green)"/>
      <line x1="390" y1="200" x2="390" y2="344" stroke="#00ff88" strokeWidth="1.2" markerEnd="url(#aws-vpc-arr-green)"/>
      <line x1="696" y1="200" x2="696" y2="344" stroke="#00ff88" strokeWidth="1.2" markerEnd="url(#aws-vpc-arr-green)"/>
      
      <line x1="226" y1="344" x2="226" y2="200" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,2" markerEnd="url(#aws-vpc-arr-orange)"/>
      <line x1="532" y1="344" x2="532" y2="200" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,2" markerEnd="url(#aws-vpc-arr-orange)"/>
      <line x1="838" y1="344" x2="838" y2="200" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,2" markerEnd="url(#aws-vpc-arr-orange)"/>
      
      <line x1="165" y1="554" x2="165" y2="635" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="3,2" markerEnd="url(#aws-vpc-arr-purple)"/>
      <line x1="471" y1="554" x2="471" y2="635" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="3,2" markerEnd="url(#aws-vpc-arr-purple)"/>
      <line x1="777" y1="554" x2="777" y2="635" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="3,2" markerEnd="url(#aws-vpc-arr-purple)"/>

      
      <line x1="16"  y1="706" x2="38"  y2="706" stroke="#3b82f6" strokeWidth="1.5"/>
      <text x="42"  y="710" fontSize="7.5" fill="#94a3b8">HTTPS ingress</text>
      <line x1="140" y1="706" x2="162" y2="706" stroke="#00ff88" strokeWidth="1.5"/>
      <text x="166" y="710" fontSize="7.5" fill="#94a3b8">ALB → pod</text>
      <line x1="250" y1="706" x2="272" y2="706" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3,2"/>
      <text x="276" y="710" fontSize="7.5" fill="#94a3b8">NAT egress</text>
      <line x1="360" y1="706" x2="382" y2="706" stroke="#8b5cf6" strokeWidth="1.5" strokeDasharray="3,2"/>
      <text x="386" y="710" fontSize="7.5" fill="#94a3b8">pod → VPC EP</text>
      <text x="520" y="710" fontSize="7.5" fill="#475569">Spare subnets (dashed border) = count=0 in Terraform, reserved CIDR for future tiers</text>
        </svg>
  );
}
