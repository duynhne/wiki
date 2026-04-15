export function AwsVpcEndpointsDetailSvg() {
  return (
    <svg viewBox="0 0 920 240" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full" style={{ fontFamily: "var(--font-wiki-mono), monospace" }} role="img" aria-label="Chi tiết VPC endpoints">
      <title>VPC Interface endpoints và S3 Gateway</title>

      <rect x="4" y="4" width="912" height="232" rx="9" fill="rgba(99,102,241,0.04)" stroke="#4f46e5" strokeWidth="1" strokeDasharray="4,2"/>
      
      <rect x="14"  y="14" width="172" height="52" rx="5" fill="rgba(99,102,241,0.1)" stroke="rgba(99,102,241,0.3)" strokeWidth="1"/>
      <text x="100" y="31"  textAnchor="middle" fontSize="9"   fontWeight="700" fill="#818cf8">.sts</text>
      <text x="100" y="43"  textAnchor="middle" fontSize="7.5" fill="#a5b4fc">IRSA token exchange</text>
      <text x="100" y="58"  textAnchor="middle" fontSize="7"   fill="#64748b">Thiếu → all AWS SDK fail</text>

      <rect x="196" y="14" width="172" height="52" rx="5" fill="rgba(99,102,241,0.1)" stroke="rgba(99,102,241,0.3)" strokeWidth="1"/>
      <text x="282" y="31"  textAnchor="middle" fontSize="9"   fontWeight="700" fill="#818cf8">.ec2</text>
      <text x="282" y="43"  textAnchor="middle" fontSize="7.5" fill="#a5b4fc">Karpenter provision</text>
      <text x="282" y="58"  textAnchor="middle" fontSize="7"   fill="#64748b">Thiếu → cluster not scale</text>

      <rect x="378" y="14" width="172" height="52" rx="5" fill="rgba(99,102,241,0.1)" stroke="rgba(99,102,241,0.3)" strokeWidth="1"/>
      <text x="464" y="31"  textAnchor="middle" fontSize="9"   fontWeight="700" fill="#818cf8">.eks</text>
      <text x="464" y="43"  textAnchor="middle" fontSize="7.5" fill="#a5b4fc">kubectl / kubelet reg</text>
      <text x="464" y="58"  textAnchor="middle" fontSize="7"   fill="#64748b">Thiếu → node not join</text>

      <rect x="560" y="14" width="172" height="52" rx="5" fill="rgba(6,182,212,0.1)" stroke="rgba(6,182,212,0.3)" strokeWidth="1"/>
      <text x="646" y="31"  textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#22d3ee">.elasticfilesystem</text>
      <text x="646" y="43"  textAnchor="middle" fontSize="7.5" fill="#67e8f9">EFS RWX volumes</text>
      <text x="646" y="58"  textAnchor="middle" fontSize="7"   fill="#64748b">Thiếu → ContainerCreating</text>

      <rect x="742" y="14" width="174" height="52" rx="5" fill="rgba(245,158,11,0.1)" stroke="rgba(245,158,11,0.3)" strokeWidth="1"/>
      <text x="829" y="31"  textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fbbf24">.secretsmanager</text>
      <text x="829" y="43"  textAnchor="middle" fontSize="7.5" fill="#fde68a">ESO secret sync</text>
      <text x="829" y="58"  textAnchor="middle" fontSize="7"   fill="#64748b">Thiếu → ESO crash</text>

      
      <rect x="14"  y="76" width="172" height="52" rx="5" fill="rgba(16,185,129,0.1)" stroke="rgba(16,185,129,0.3)" strokeWidth="1"/>
      <text x="100" y="93"  textAnchor="middle" fontSize="9"   fontWeight="700" fill="#34d399">.ssm</text>
      <text x="100" y="105" textAnchor="middle" fontSize="7.5" fill="#6ee7b7">SSM Session Manager</text>
      <text x="100" y="120" textAnchor="middle" fontSize="7"   fill="#64748b">Thiếu → no node shell</text>

      <rect x="196" y="76" width="172" height="52" rx="5" fill="rgba(16,185,129,0.1)" stroke="rgba(16,185,129,0.3)" strokeWidth="1"/>
      <text x="282" y="93"  textAnchor="middle" fontSize="9"   fontWeight="700" fill="#34d399">.ssmmessages</text>
      <text x="282" y="105" textAnchor="middle" fontSize="7.5" fill="#6ee7b7">SSM data channel</text>
      <text x="282" y="120" textAnchor="middle" fontSize="7"   fill="#64748b">Thiếu → session hang</text>

      <rect x="378" y="76" width="172" height="52" rx="5" fill="rgba(16,185,129,0.1)" stroke="rgba(16,185,129,0.3)" strokeWidth="1"/>
      <text x="464" y="93"  textAnchor="middle" fontSize="9"   fontWeight="700" fill="#34d399">.ec2messages</text>
      <text x="464" y="105" textAnchor="middle" fontSize="7.5" fill="#6ee7b7">EC2 ↔ SSM relay</text>
      <text x="464" y="120" textAnchor="middle" fontSize="7"   fill="#64748b">Thiếu → SSM cmd fail</text>

      <rect x="560" y="76" width="172" height="52" rx="5" fill="rgba(59,130,246,0.1)" stroke="rgba(59,130,246,0.3)" strokeWidth="1"/>
      <text x="646" y="93"  textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#60a5fa">.elasticloadbalancing</text>
      <text x="646" y="105" textAnchor="middle" fontSize="7.5" fill="#93c5fd">ALB Controller API</text>
      <text x="646" y="120" textAnchor="middle" fontSize="7"   fill="#64748b">Thiếu → Ingress pending</text>

      <rect x="742" y="76" width="174" height="52" rx="5" fill="rgba(245,158,11,0.08)" stroke="rgba(245,158,11,0.4)" strokeWidth="1.5" strokeDasharray="4,2"/>
      <text x="829" y="93"  textAnchor="middle" fontSize="9"   fontWeight="700" fill="#fbbf24">🗄️ S3 Gateway</text>
      <text x="829" y="105" textAnchor="middle" fontSize="7.5" fill="#fde68a">FREE · RT entry (no ENI)</text>
      <text x="829" y="120" textAnchor="middle" fontSize="7"   fill="#64748b">ECR pull · AL2023 yum</text>

      
      <rect x="14" y="138" width="892" height="38" rx="6" fill="rgba(0,255,136,0.05)" stroke="rgba(0,255,136,0.2)" strokeWidth="1"/>
      <text x="460" y="154" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#00ff88">☸️ EKS Control Plane (AWS Managed) — Private endpoint only</text>
      <text x="460" y="168" textAnchor="middle" fontSize="7.5" fill="#94a3b8">kubectl → VPC EP .eks → control plane ENI in each private subnet (AZ-a/b/c) · Kubelet registers via private endpoint · No public access</text>

      <rect x="14" y="186" width="892" height="42" rx="5" fill="rgba(239,68,68,0.05)" stroke="rgba(239,68,68,0.18)" strokeWidth="1"/>
      <text x="460" y="202" textAnchor="middle" fontSize="8" fontWeight="700" fill="#f87171">🔒 Security &amp; Terraform</text>
      <text x="460" y="215" textAnchor="middle" fontSize="7.5" fill="#94a3b8">vpce-sg inbound: 443 from 10.0.11.0/24 + 10.0.12.0/24 + 10.0.13.0/24  ·  Private DNS enabled → *.amazonaws.com resolves to private IP</text>
      <text x="460" y="227" textAnchor="middle" fontSize="7.5" fill="#64748b">
        {`Terraform: for_each = toset(['sts','ec2','eks','elasticfilesystem','secretsmanager','ssm','ssmmessages','ec2messages','elasticloadbalancing'])`}
      </text>
        </svg>
  );
}
