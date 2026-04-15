export function AwsInterviewNatIgwSvg() {
  return (
    <svg viewBox="0 0 860 140" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full" style={{ fontFamily: "var(--font-wiki-mono), monospace" }} role="img" aria-label="So sánh IGW và NAT Gateway">
      <title>IGW vs NAT</title>

      <defs>
        <marker id="aws-iv-iv-b" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto"><polygon points="0 0,6 2.5,0 5" fill="#3b82f6"/></marker>
        <marker id="aws-iv-iv-o" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto"><polygon points="0 0,6 2.5,0 5" fill="#f59e0b"/></marker>
        <marker id="aws-iv-iv-g" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto"><polygon points="0 0,6 2.5,0 5" fill="#00ff88"/></marker>
        <marker id="aws-iv-iv-r" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto"><polygon points="0 0,6 2.5,0 5" fill="#ef4444"/></marker>
      </defs>
      
      <rect x="8" y="8" width="420" height="60" rx="3" fill="rgba(59,130,246,0.05)" stroke="rgba(59,130,246,0.2)" strokeWidth="1"/>
      <text x="218" y="24" textAnchor="middle" fontSize="7.5" fill="#60a5fa" fontWeight="700">Internet Gateway — 2-way (public subnet)</text>
      <rect x="16" y="32" width="60" height="28" rx="2" fill="rgba(100,116,139,0.1)" stroke="rgba(100,116,139,0.3)" strokeWidth="1"/>
      <text x="46" y="50" textAnchor="middle" fontSize="7" fill="#94a3b8">🌍 Internet</text>
      <line x1="76" y1="46" x2="106" y2="46" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#aws-iv-iv-b)"/>
      <line x1="106" y1="50" x2="76" y2="50" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#aws-iv-iv-b)"/>
      <rect x="106" y="32" width="70" height="28" rx="2" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" strokeWidth="1"/>
      <text x="141" y="48" textAnchor="middle" fontSize="7" fill="#60a5fa">IGW</text>
      <line x1="176" y1="46" x2="206" y2="46" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#aws-iv-iv-b)"/>
      <line x1="206" y1="50" x2="176" y2="50" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#aws-iv-iv-b)"/>
      <rect x="206" y="32" width="100" height="28" rx="2" fill="rgba(59,130,246,0.08)" stroke="rgba(59,130,246,0.2)" strokeWidth="1"/>
      <text x="256" y="44" textAnchor="middle" fontSize="7" fill="#60a5fa">EC2 (Elastic IP)</text>
      <text x="256" y="56" textAnchor="middle" fontSize="6.5" fill="#64748b">public subnet</text>
      <text x="356" y="38" fontSize="7" fill="#94a3b8">route: 0.0.0.0/0 → IGW</text>
      <text x="356" y="52" fontSize="7" fill="#94a3b8">EC2 must have public IP</text>
      <text x="356" y="64" fontSize="7" fill="#00ff88">↔ bidirectional</text>
      
      <rect x="8" y="76" width="420" height="60" rx="3" fill="rgba(245,158,11,0.05)" stroke="rgba(245,158,11,0.2)" strokeWidth="1"/>
      <text x="218" y="92" textAnchor="middle" fontSize="7.5" fill="#fbbf24" fontWeight="700">NAT Gateway — outbound only (private subnet)</text>
      <rect x="16" y="100" width="60" height="28" rx="2" fill="rgba(100,116,139,0.1)" stroke="rgba(100,116,139,0.3)" strokeWidth="1"/>
      <text x="46" y="118" textAnchor="middle" fontSize="7" fill="#94a3b8">🌍 Internet</text>
      <line x1="76" y1="114" x2="106" y2="114" stroke="rgba(245,158,11,0.3)" strokeWidth="1" strokeDasharray="3,2"/>
      <text x="91" y="109" textAnchor="middle" fontSize="6" fill="#ef4444">blocked</text>
      <rect x="106" y="100" width="56" height="28" rx="2" fill="rgba(245,158,11,0.08)" stroke="#f59e0b" strokeWidth="1"/>
      <text x="134" y="112" textAnchor="middle" fontSize="7" fill="#fbbf24">NAT GW</text>
      <text x="134" y="122" textAnchor="middle" fontSize="6" fill="#64748b">pub subnet</text>
      <line x1="76" y1="117" x2="106" y2="117" stroke="rgba(245,158,11,0.2)" strokeWidth="1"/>
      <line x1="162" y1="114" x2="192" y2="114" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#aws-iv-iv-o)"/>
      <line x1="192" y1="117" x2="162" y2="117" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#aws-iv-iv-o)"/>
      <rect x="192" y="100" width="100" height="28" rx="2" fill="rgba(245,158,11,0.06)" stroke="rgba(245,158,11,0.2)" strokeWidth="1"/>
      <text x="242" y="112" textAnchor="middle" fontSize="7" fill="#fbbf24">EKS Pod / EC2</text>
      <text x="242" y="122" textAnchor="middle" fontSize="6.5" fill="#64748b">private subnet (no public IP)</text>
      <text x="335" y="106" fontSize="7" fill="#94a3b8">route: 0.0.0.0/0 → NAT GW</text>
      <text x="335" y="118" fontSize="7" fill="#f59e0b">SNAT: private IP → NAT EIP</text>
      <text x="335" y="130" fontSize="7" fill="#ef4444">→ outbound only</text>
      
      <rect x="438" y="8" width="414" height="128" rx="3" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
      <text x="645" y="24" textAnchor="middle" fontSize="8" fill="#94a3b8" fontWeight="700">Câu trả lời ngắn cho phỏng vấn</text>
      <text x="446" y="40" fontSize="7.5" fill="#60a5fa">IGW: attach VPC, enable 2-way internet cho public subnet.</text>
      <text x="446" y="54" fontSize="7.5" fill="#fbbf24">NAT GW: đặt trong public subnet, cho private subnet đi ra ngoài 1 chiều.</text>
      <text x="446" y="70" fontSize="7.5" fill="#00ff88">Cả 2 dùng cùng nhau:</text>
      <text x="446" y="83" fontSize="7" fill="#94a3b8">Private subnet → route 0.0.0.0/0 → NAT GW (in public subnet)</text>
      <text x="446" y="96" fontSize="7" fill="#94a3b8">NAT GW → IGW → Internet (NAT GW dùng IGW để ra ngoài)</text>
      <text x="446" y="112" fontSize="7.5" fill="#ef4444">Không có IGW = NAT GW không hoạt động được.</text>
      <text x="446" y="126" fontSize="7.5" fill="#64748b">Cost: NAT GW ~$32/tháng + $0.045/GB. PROD: 2 NAT GW (1 per AZ).</text>
        </svg>
  );
}
