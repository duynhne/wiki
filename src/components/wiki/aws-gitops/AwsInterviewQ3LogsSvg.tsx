export function AwsInterviewQ3LogsSvg() {
  return (
    <svg
      viewBox="0 0 820 80"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full"
      style={{ fontFamily: "var(--font-wiki-mono), monospace" }}
      role="img"
      aria-label="Luồng log RDS và RabbitMQ tới Elasticsearch"
    >
      <title>RDS và RabbitMQ log paths</title>
      <defs>
        <marker id="aws-q3-o" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0 0,6 2.5,0 5" fill="#f59e0b" />
        </marker>
        <marker id="aws-q3-b" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0 0,6 2.5,0 5" fill="#3b82f6" />
        </marker>
      </defs>
      <text x="8" y="16" fontSize="7.5" fill="#f59e0b" fontWeight="700">
        RDS path:
      </text>
      <rect x="8" y="22" width="64" height="22" rx="2" fill="rgba(245,158,11,0.08)" stroke="rgba(245,158,11,0.2)" strokeWidth="1" />
      <text x="40" y="37" textAnchor="middle" fontSize="7" fill="#f59e0b">
        RDS Postgres
      </text>
      <line x1="72" y1="33" x2="90" y2="33" stroke="#f59e0b" strokeWidth="1.2" markerEnd="url(#aws-q3-o)" />
      <rect x="90" y="22" width="90" height="22" rx="2" fill="rgba(245,158,11,0.08)" stroke="rgba(245,158,11,0.2)" strokeWidth="1" />
      <text x="135" y="37" textAnchor="middle" fontSize="7" fill="#f59e0b">
        CW Logs Group
      </text>
      <line x1="180" y1="33" x2="198" y2="33" stroke="#f59e0b" strokeWidth="1.2" markerEnd="url(#aws-q3-o)" />
      <rect x="198" y="22" width="110" height="22" rx="2" fill="rgba(245,158,11,0.08)" stroke="rgba(245,158,11,0.2)" strokeWidth="1" />
      <text x="253" y="37" textAnchor="middle" fontSize="7" fill="#f59e0b">
        Kinesis Firehose
      </text>
      <line x1="308" y1="33" x2="326" y2="33" stroke="#f59e0b" strokeWidth="1.2" markerEnd="url(#aws-q3-o)" />
      <rect x="326" y="22" width="76" height="22" rx="2" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" strokeWidth="1.2" />
      <text x="364" y="37" textAnchor="middle" fontSize="7" fill="#f59e0b">
        Elasticsearch
      </text>
      <text x="416" y="37" fontSize="7" fill="#64748b">
        ← managed, no agent on RDS
      </text>
      <text x="8" y="68" fontSize="7.5" fill="#60a5fa" fontWeight="700">
        RabbitMQ path:
      </text>
      <rect x="84" y="54" width="80" height="22" rx="2" fill="rgba(59,130,246,0.08)" stroke="rgba(59,130,246,0.2)" strokeWidth="1" />
      <text x="124" y="69" textAnchor="middle" fontSize="7" fill="#60a5fa">
        RabbitMQ pod
      </text>
      <line x1="164" y1="65" x2="182" y2="65" stroke="#3b82f6" strokeWidth="1.2" markerEnd="url(#aws-q3-b)" />
      <rect x="182" y="54" width="96" height="22" rx="2" fill="rgba(59,130,246,0.08)" stroke="rgba(59,130,246,0.2)" strokeWidth="1" />
      <text x="230" y="69" textAnchor="middle" fontSize="7" fill="#60a5fa">
        Filebeat sidecar
      </text>
      <line x1="278" y1="65" x2="296" y2="65" stroke="#3b82f6" strokeWidth="1.2" markerEnd="url(#aws-q3-b)" />
      <rect x="296" y="54" width="80" height="22" rx="2" fill="rgba(59,130,246,0.08)" stroke="rgba(59,130,246,0.2)" strokeWidth="1" />
      <text x="336" y="69" textAnchor="middle" fontSize="7" fill="#60a5fa">
        Logstash
      </text>
      <line x1="376" y1="65" x2="394" y2="65" stroke="#3b82f6" strokeWidth="1.2" markerEnd="url(#aws-q3-b)" />
      <rect x="394" y="54" width="76" height="22" rx="2" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" strokeWidth="1.2" />
      <text x="432" y="69" textAnchor="middle" fontSize="7" fill="#60a5fa">
        Elasticsearch
      </text>
      <text x="484" y="69" fontSize="7" fill="#64748b">
        ← or direct output.elasticsearch
      </text>
    </svg>
  );
}
