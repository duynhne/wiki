export function GcpInterviewQ3GcpLogsSvg() {
  return (
    <svg
      viewBox="0 0 820 64"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full"
      style={{ fontFamily: "var(--font-wiki-mono), monospace" }}
      role="img"
      aria-label="Cloud SQL và GKE logs pipeline"
    >
      <title>Cloud SQL và GKE log paths trên GCP</title>
      <defs>
        <marker id="gcp-q3-y" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0 0,6 2.5,0 5" fill="#fbbc04" />
        </marker>
        <marker id="gcp-q3-b" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0 0,6 2.5,0 5" fill="#4285f4" />
        </marker>
      </defs>
      <text x="8" y="14" fontSize="7.5" fill="#fbbc04" fontWeight="700">
        Cloud SQL:
      </text>
      <rect x="70" y="4" width="80" height="22" rx="2" fill="rgba(251,188,4,0.08)" stroke="rgba(251,188,4,0.2)" strokeWidth="1" />
      <text x="110" y="19" textAnchor="middle" fontSize="7" fill="#fbbc04">
        Cloud SQL
      </text>
      <line x1="150" y1="15" x2="166" y2="15" stroke="#fbbc04" strokeWidth="1.2" markerEnd="url(#gcp-q3-y)" />
      <rect x="166" y="4" width="96" height="22" rx="2" fill="rgba(251,188,4,0.08)" stroke="rgba(251,188,4,0.2)" strokeWidth="1" />
      <text x="214" y="19" textAnchor="middle" fontSize="7" fill="#fbbc04">
        Cloud Logging
      </text>
      <line x1="262" y1="15" x2="278" y2="15" stroke="#fbbc04" strokeWidth="1.2" markerEnd="url(#gcp-q3-y)" />
      <rect x="278" y="4" width="80" height="22" rx="2" fill="rgba(251,188,4,0.08)" stroke="rgba(251,188,4,0.2)" strokeWidth="1" />
      <text x="318" y="19" textAnchor="middle" fontSize="7" fill="#fbbc04">
        BigQuery
      </text>
      <text x="370" y="15" fontSize="7" fill="#64748b">
        or
      </text>
      <line x1="382" y1="15" x2="398" y2="15" stroke="#fbbc04" strokeWidth="1.2" markerEnd="url(#gcp-q3-y)" />
      <rect x="398" y="4" width="66" height="22" rx="2" fill="rgba(251,188,4,0.06)" stroke="rgba(251,188,4,0.12)" strokeWidth="1" />
      <text x="431" y="19" textAnchor="middle" fontSize="7" fill="#fbbc04">
        Pub/Sub
      </text>
      <line x1="464" y1="15" x2="480" y2="15" stroke="#fbbc04" strokeWidth="1.2" markerEnd="url(#gcp-q3-y)" />
      <rect x="480" y="4" width="66" height="22" rx="2" fill="rgba(251,188,4,0.06)" stroke="rgba(251,188,4,0.12)" strokeWidth="1" />
      <text x="513" y="15" textAnchor="middle" fontSize="7" fill="#fbbc04">
        Dataflow
      </text>
      <text x="513" y="23" textAnchor="middle" fontSize="6.5" fill="#64748b">
        / Logstash
      </text>
      <line x1="546" y1="15" x2="562" y2="15" stroke="#fbbc04" strokeWidth="1.2" markerEnd="url(#gcp-q3-y)" />
      <rect x="562" y="4" width="80" height="22" rx="2" fill="rgba(251,188,4,0.1)" stroke="#fbbc04" strokeWidth="1.2" />
      <text x="602" y="19" textAnchor="middle" fontSize="7" fill="#fbbc04">
        Elasticsearch
      </text>
      <text x="8" y="52" fontSize="7.5" fill="#4285f4" fontWeight="700">
        GKE / RabbitMQ:
      </text>
      <rect x="88" y="42" width="80" height="22" rx="2" fill="rgba(66,133,244,0.08)" stroke="rgba(66,133,244,0.2)" strokeWidth="1" />
      <text x="128" y="57" textAnchor="middle" fontSize="7" fill="#4285f4">
        Pod stdout
      </text>
      <line x1="168" y1="53" x2="184" y2="53" stroke="#4285f4" strokeWidth="1.2" markerEnd="url(#gcp-q3-b)" />
      <rect x="184" y="42" width="96" height="22" rx="2" fill="rgba(66,133,244,0.08)" stroke="rgba(66,133,244,0.2)" strokeWidth="1" />
      <text x="232" y="57" textAnchor="middle" fontSize="7" fill="#4285f4">
        Fluentbit (built-in)
      </text>
      <line x1="280" y1="53" x2="296" y2="53" stroke="#4285f4" strokeWidth="1.2" markerEnd="url(#gcp-q3-b)" />
      <rect x="296" y="42" width="96" height="22" rx="2" fill="rgba(66,133,244,0.08)" stroke="rgba(66,133,244,0.2)" strokeWidth="1" />
      <text x="344" y="57" textAnchor="middle" fontSize="7" fill="#4285f4">
        Cloud Logging
      </text>
      <line x1="392" y1="53" x2="408" y2="53" stroke="#4285f4" strokeWidth="1.2" markerEnd="url(#gcp-q3-b)" />
      <rect x="408" y="42" width="60" height="22" rx="2" fill="rgba(66,133,244,0.06)" stroke="rgba(66,133,244,0.12)" strokeWidth="1" />
      <text x="438" y="57" textAnchor="middle" fontSize="7" fill="#4285f4">
        Loki / ES
      </text>
      <text x="484" y="55" fontSize="7" fill="#34a853">
        ← Autopilot: Fluentbit sẵn có
      </text>
    </svg>
  );
}
