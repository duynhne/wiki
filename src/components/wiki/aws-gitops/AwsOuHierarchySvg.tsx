/** OU hierarchy — Control Tower (wiki gitops-eks-portfolio); ids prefixed aws-ou- */
export function AwsOuHierarchySvg() {
  return (
    <svg
      viewBox="0 0 920 420"
      xmlns="http://www.w3.org/2000/svg"
      className="wiki-aws-gitops-svg aws-ou-hierarchy-svg h-auto w-full max-w-[min(920px,100%)] block"
      style={{ fontFamily: "var(--font-wiki-mono), ui-monospace, monospace" }}
      role="img"
      aria-label="AWS Organizations OU hierarchy"
    >
      <title>OU hierarchy and core accounts</title>
      
      <rect x="360" y="6" width="200" height="42" rx="7" fill="rgba(253,224,71,0.1)" stroke="#fcd34d" strokeWidth="2"/>
      <text x="460" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fcd34d">Root</text>
      <text x="460" y="39" textAnchor="middle" fontSize="8" fill="#94a3b8">AWS Organizations Root</text>
      
      <line x1="460" y1="48" x2="460" y2="66" stroke="#334155" strokeWidth="1.5"/>
      <line x1="90" y1="66" x2="830" y2="66" stroke="#334155" strokeWidth="1.5"/>
      <line x1="90" y1="66" x2="90" y2="84" stroke="#334155" strokeWidth="1.5"/>
      <line x1="278" y1="66" x2="278" y2="84" stroke="#334155" strokeWidth="1.5"/>
      <line x1="460" y1="66" x2="460" y2="84" stroke="#334155" strokeWidth="1.5"/>
      <line x1="650" y1="66" x2="650" y2="84" stroke="#334155" strokeWidth="1.5"/>
      <line x1="830" y1="66" x2="830" y2="84" stroke="#334155" strokeWidth="1.5"/>
      
      <rect x="18" y="84" width="144" height="48" rx="6" fill="rgba(253,224,71,0.07)" stroke="#fcd34d" strokeWidth="1.5"/>
      <text x="90" y="103" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fcd34d">Management OU</text>
      <text x="90" y="117" textAnchor="middle" fontSize="7.5" fill="#94a3b8">Root (Payer) account</text>
      <text x="90" y="128" textAnchor="middle" fontSize="7" fill="#475569">NO workloads!</text>
      <rect x="204" y="84" width="148" height="48" rx="6" fill="rgba(239,68,68,0.07)" stroke="#ef4444" strokeWidth="1.5"/>
      <text x="278" y="103" textAnchor="middle" fontSize="9" fontWeight="700" fill="#f87171">Security OU</text>
      <text x="278" y="117" textAnchor="middle" fontSize="7.5" fill="#94a3b8">Auto by Control Tower</text>
      <text x="278" y="128" textAnchor="middle" fontSize="7" fill="#475569">Audit + Log Archive</text>
      <rect x="382" y="84" width="156" height="48" rx="6" fill="rgba(59,130,246,0.07)" stroke="#3b82f6" strokeWidth="1.5"/>
      <text x="460" y="103" textAnchor="middle" fontSize="9" fontWeight="700" fill="#60a5fa">Infrastructure OU</text>
      <text x="460" y="117" textAnchor="middle" fontSize="7.5" fill="#94a3b8">Shared services</text>
      <text x="460" y="128" textAnchor="middle" fontSize="7" fill="#475569">Network + Shared Svc</text>
      <rect x="572" y="84" width="156" height="48" rx="6" fill="rgba(0,255,136,0.07)" stroke="#00ff88" strokeWidth="1.5"/>
      <text x="650" y="103" textAnchor="middle" fontSize="9" fontWeight="700" fill="#00ff88">Workloads OU</text>
      <text x="650" y="117" textAnchor="middle" fontSize="7.5" fill="#94a3b8">App team accounts</text>
      <text x="650" y="128" textAnchor="middle" fontSize="7" fill="#475569">Sub-OUs: Prod / Non-Prod</text>
      <rect x="758" y="84" width="144" height="48" rx="6" fill="rgba(139,92,246,0.07)" stroke="#8b5cf6" strokeWidth="1.5"/>
      <text x="830" y="103" textAnchor="middle" fontSize="9" fontWeight="700" fill="#a78bfa">Sandbox OU</text>
      <text x="830" y="117" textAnchor="middle" fontSize="7.5" fill="#94a3b8">Experimenting</text>
      <text x="830" y="128" textAnchor="middle" fontSize="7" fill="#475569">Max SCP restrictions</text>
      
      <line x1="278" y1="132" x2="278" y2="148" stroke="#ef4444" strokeWidth="1"/>
      <line x1="220" y1="148" x2="336" y2="148" stroke="#ef4444" strokeWidth="1"/>
      <line x1="220" y1="148" x2="220" y2="162" stroke="#ef4444" strokeWidth="1"/>
      <line x1="336" y1="148" x2="336" y2="162" stroke="#ef4444" strokeWidth="1"/>
      <rect x="162" y="162" width="116" height="68" rx="5" fill="rgba(239,68,68,0.05)" stroke="rgba(239,68,68,0.25)" strokeWidth="1"/>
      <text x="220" y="180" textAnchor="middle" fontSize="8" fontWeight="700" fill="#f87171">📋 Audit</text>
      <text x="220" y="193" textAnchor="middle" fontSize="7" fill="#64748b">Security Hub admin</text>
      <text x="220" y="205" textAnchor="middle" fontSize="7" fill="#64748b">GuardDuty admin</text>
      <text x="220" y="217" textAnchor="middle" fontSize="7" fill="#64748b">Config aggregator</text>
      <text x="220" y="226" textAnchor="middle" fontSize="6.5" fill="#334155">Inspector central</text>
      <rect x="282" y="162" width="116" height="68" rx="5" fill="rgba(239,68,68,0.05)" stroke="rgba(239,68,68,0.25)" strokeWidth="1"/>
      <text x="340" y="180" textAnchor="middle" fontSize="8" fontWeight="700" fill="#f87171">🪵 Log Archive</text>
      <text x="340" y="193" textAnchor="middle" fontSize="7" fill="#64748b">S3: CloudTrail (all)</text>
      <text x="340" y="205" textAnchor="middle" fontSize="7" fill="#64748b">S3: VPC Flow Logs</text>
      <text x="340" y="217" textAnchor="middle" fontSize="7" fill="#64748b">S3: Config history</text>
      <text x="340" y="226" textAnchor="middle" fontSize="6.5" fill="#334155">S3: ALB access logs</text>
      
      <line x1="460" y1="132" x2="460" y2="148" stroke="#3b82f6" strokeWidth="1"/>
      <line x1="416" y1="148" x2="504" y2="148" stroke="#3b82f6" strokeWidth="1"/>
      <line x1="416" y1="148" x2="416" y2="162" stroke="#3b82f6" strokeWidth="1"/>
      <line x1="504" y1="148" x2="504" y2="162" stroke="#3b82f6" strokeWidth="1"/>
      <rect x="362" y="162" width="108" height="68" rx="5" fill="rgba(59,130,246,0.05)" stroke="rgba(59,130,246,0.25)" strokeWidth="1"/>
      <text x="416" y="180" textAnchor="middle" fontSize="8" fontWeight="700" fill="#60a5fa">🌐 Network</text>
      <text x="416" y="193" textAnchor="middle" fontSize="7" fill="#64748b">Transit Gateway</text>
      <text x="416" y="205" textAnchor="middle" fontSize="7" fill="#64748b">Central VPC EPs</text>
      <text x="416" y="217" textAnchor="middle" fontSize="7" fill="#64748b">DNS Resolver</text>
      <text x="416" y="226" textAnchor="middle" fontSize="6.5" fill="#334155">Egress VPC</text>
      <rect x="476" y="162" width="108" height="68" rx="5" fill="rgba(59,130,246,0.05)" stroke="rgba(59,130,246,0.25)" strokeWidth="1"/>
      <text x="530" y="180" textAnchor="middle" fontSize="8" fontWeight="700" fill="#60a5fa">🛠️ Shared Svc</text>
      <text x="530" y="193" textAnchor="middle" fontSize="7" fill="#64748b">ECR (private)</text>
      <text x="530" y="205" textAnchor="middle" fontSize="7" fill="#64748b">Secrets Manager</text>
      <text x="530" y="217" textAnchor="middle" fontSize="7" fill="#64748b">SSM Param Store</text>
      <text x="530" y="226" textAnchor="middle" fontSize="6.5" fill="#334155">Artifact registry</text>
      
      <line x1="650" y1="132" x2="650" y2="148" stroke="#00ff88" strokeWidth="1"/>
      <line x1="608" y1="148" x2="692" y2="148" stroke="#00ff88" strokeWidth="1"/>
      <line x1="608" y1="148" x2="608" y2="162" stroke="#00ff88" strokeWidth="1"/>
      <line x1="692" y1="148" x2="692" y2="162" stroke="#00ff88" strokeWidth="1"/>
      <rect x="572" y="162" width="72" height="28" rx="4" fill="rgba(0,255,136,0.05)" stroke="rgba(0,255,136,0.2)" strokeWidth="1"/>
      <text x="608" y="174" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#00ff88">Prod Sub-OU</text>
      <text x="608" y="184" textAnchor="middle" fontSize="6.5" fill="#64748b">Strict SCPs</text>
      <rect x="656" y="162" width="72" height="28" rx="4" fill="rgba(0,255,136,0.05)" stroke="rgba(0,255,136,0.2)" strokeWidth="1"/>
      <text x="692" y="174" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#00ff88">NonProd Sub-OU</text>
      <text x="692" y="184" textAnchor="middle" fontSize="6.5" fill="#64748b">Dev / Staging</text>
      
      <line x1="608" y1="190" x2="608" y2="204" stroke="#00ff88" strokeWidth="1"/>
      <rect x="568" y="204" width="80" height="52" rx="4" fill="rgba(0,255,136,0.04)" stroke="rgba(0,255,136,0.2)" strokeWidth="1"/>
      <text x="608" y="220" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#86efac">Prod Account</text>
      <text x="608" y="232" textAnchor="middle" fontSize="6.5" fill="#475569">EKS prod</text>
      <text x="608" y="244" textAnchor="middle" fontSize="6.5" fill="#475569">10.0.0.0/16</text>
      
      <line x1="692" y1="190" x2="692" y2="204" stroke="#00ff88" strokeWidth="1"/>
      <line x1="660" y1="204" x2="724" y2="204" stroke="#00ff88" strokeWidth="1"/>
      <line x1="660" y1="204" x2="660" y2="216" stroke="#00ff88" strokeWidth="1"/>
      <line x1="724" y1="204" x2="724" y2="216" stroke="#00ff88" strokeWidth="1"/>
      <rect x="628" y="216" width="64" height="42" rx="4" fill="rgba(59,130,246,0.04)" stroke="rgba(59,130,246,0.2)" strokeWidth="1"/>
      <text x="660" y="230" textAnchor="middle" fontSize="7" fontWeight="700" fill="#93c5fd">Dev Account</text>
      <text x="660" y="241" textAnchor="middle" fontSize="6.5" fill="#475569">10.1.0.0/16</text>
      <text x="660" y="252" textAnchor="middle" fontSize="6.5" fill="#fcd34d">{`← Duy's project`}</text>
      <rect x="696" y="216" width="56" height="42" rx="4" fill="rgba(139,92,246,0.04)" stroke="rgba(139,92,246,0.2)" strokeWidth="1"/>
      <text x="724" y="230" textAnchor="middle" fontSize="7" fontWeight="700" fill="#c4b5fd">Staging</text>
      <text x="724" y="241" textAnchor="middle" fontSize="6.5" fill="#475569">10.2.0.0/16</text>
      <text x="724" y="252" textAnchor="middle" fontSize="6.5" fill="#475569">prod-like</text>
      
      <rect x="18" y="296" width="884" height="32" rx="5" fill="rgba(253,224,71,0.04)" stroke="rgba(253,224,71,0.15)" strokeWidth="1"/>
      <text x="460" y="310" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fcd34d">SCPs: Root → OU → Account (additive deny, không override allow, kể cả root user bị chặn)</text>
      <text x="460" y="322" textAnchor="middle" fontSize="7.5" fill="#64748b">Prod SCP: deny iam:CreateUser · deny cloudtrail:StopLogging · deny ec2:TerminateInstances without MFA · region lock</text>
      
      <rect x="18" y="340" width="884" height="28" rx="5" fill="rgba(6,182,212,0.04)" stroke="rgba(6,182,212,0.15)" strokeWidth="1"/>
      <text x="460" y="354" textAnchor="middle" fontSize="8" fontWeight="700" fill="#06b6d4">AWS Control Tower: auto-creates Security OU · manages guardrails · Account Factory (vending machine tạo account mới với baseline config)</text>
      <text x="460" y="366" textAnchor="middle" fontSize="7.5" fill="#64748b">Terraform Customizations for Control Tower (CfCT) hoặc Landing Zone Accelerator (LZA) cho enterprise</text>
      
      <rect x="600" y="296" width="176" height="32" rx="5" fill="rgba(253,224,71,0.08)" stroke="rgba(253,224,71,0.3)" strokeWidth="1.5"/>
      <text x="688" y="310" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fcd34d">📍 Project hiện tại của Duy</text>
      <text x="688" y="323" textAnchor="middle" fontSize="7" fill="#94a3b8">Single account (chưa có LZ)</text>
    
    </svg>
  );
}
