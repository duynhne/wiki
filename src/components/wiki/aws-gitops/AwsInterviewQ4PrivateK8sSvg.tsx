export function AwsInterviewQ4PrivateK8sSvg() {
  return (
    <svg
      viewBox="0 0 860 130"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full"
      style={{ fontFamily: "var(--font-wiki-mono), monospace" }}
      role="img"
      aria-label="Luồng Internet qua ALB vào pod private trong EKS"
    >
      <title>Happy path external to private Kubernetes service</title>
      <defs>
        <marker id="aws-q4-b" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0 0,6 2.5,0 5" fill="#3b82f6" />
        </marker>
      </defs>
      <text x="8" y="14" fontSize="7.5" fill="#00ff88" fontWeight="700">
        Happy path:
      </text>
      <rect x="8" y="20" width="60" height="32" rx="2" fill="rgba(100,116,139,0.08)" stroke="rgba(100,116,139,0.2)" strokeWidth="1" />
      <text x="38" y="34" textAnchor="middle" fontSize="7" fill="#94a3b8">
        🌍 Client
      </text>
      <text x="38" y="46" textAnchor="middle" fontSize="7" fill="#64748b">
        HTTPS
      </text>
      <line x1="68" y1="36" x2="84" y2="36" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#aws-q4-b)" />
      <rect x="84" y="20" width="76" height="32" rx="2" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" strokeWidth="1.2" />
      <text x="122" y="34" textAnchor="middle" fontSize="7" fill="#60a5fa">
        Route 53
      </text>
      <text x="122" y="46" textAnchor="middle" fontSize="7" fill="#64748b">
        api.domain.com
      </text>
      <line x1="160" y1="36" x2="176" y2="36" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#aws-q4-b)" />
      <rect x="176" y="20" width="96" height="32" rx="2" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" strokeWidth="1.5" />
      <text x="224" y="32" textAnchor="middle" fontSize="7.5" fill="#60a5fa" fontWeight="700">
        ALB
      </text>
      <text x="224" y="44" textAnchor="middle" fontSize="7" fill="#64748b">
        TLS termination
      </text>
      <text x="224" y="54" textAnchor="middle" fontSize="7" fill="#64748b">
        WAF + Auth check
      </text>
      <line x1="272" y1="36" x2="288" y2="36" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#aws-q4-b)" />
      <rect x="288" y="20" width="100" height="32" rx="2" fill="rgba(59,130,246,0.08)" stroke="rgba(59,130,246,0.2)" strokeWidth="1" />
      <text x="338" y="32" textAnchor="middle" fontSize="7.5" fill="#60a5fa" fontWeight="700">
        Ingress (LBC)
      </text>
      <text x="338" y="44" textAnchor="middle" fontSize="7" fill="#64748b">
        aws-load-balancer-controller
      </text>
      <text x="338" y="54" textAnchor="middle" fontSize="7" fill="#64748b">
        IngressClass: alb
      </text>
      <line x1="388" y1="36" x2="404" y2="36" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#aws-q4-b)" />
      <rect x="404" y="20" width="90" height="32" rx="2" fill="rgba(59,130,246,0.08)" stroke="rgba(59,130,246,0.2)" strokeWidth="1" />
      <text x="449" y="34" textAnchor="middle" fontSize="7.5" fill="#60a5fa">
        Service (CIP)
      </text>
      <text x="449" y="46" textAnchor="middle" fontSize="7" fill="#64748b">
        ClusterIP, port 8080
      </text>
      <line x1="494" y1="36" x2="510" y2="36" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#aws-q4-b)" />
      <rect x="510" y="20" width="80" height="32" rx="2" fill="rgba(0,255,136,0.08)" stroke="rgba(0,255,136,0.25)" strokeWidth="1.2" />
      <text x="550" y="34" textAnchor="middle" fontSize="7.5" fill="#00ff88">
        go-api pod
      </text>
      <text x="550" y="46" textAnchor="middle" fontSize="7" fill="#64748b">
        private subnet
      </text>
      <text x="176" y="72" fontSize="6.5" fill="#64748b">
        annotations:
      </text>
      <text x="176" y="83" fontSize="6.5" fill="#64748b">
        kubernetes.io/ingress.class: alb
      </text>
      <text x="176" y="94" fontSize="6.5" fill="#64748b">
        alb.ingress.kubernetes.io/scheme: internet-facing
      </text>
      <text x="176" y="105" fontSize="6.5" fill="#64748b">
        alb.ingress.kubernetes.io/certificate-arn: arn:aws:acm:...
      </text>
      <text x="176" y="116" fontSize="6.5" fill="#64748b">
        alb.ingress.kubernetes.io/target-type: ip (pod IP direct)
      </text>
      <text x="176" y="127" fontSize="6.5" fill="#f59e0b">
        alb.ingress.kubernetes.io/waf-acl-id: ... ← WAF attach
      </text>
    </svg>
  );
}
