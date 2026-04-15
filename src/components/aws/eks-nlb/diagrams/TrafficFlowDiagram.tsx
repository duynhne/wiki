"use client";

import type { CSSProperties } from "react";
import { useState } from "react";

export function TrafficFlowDiagram() {
  const [isIp, setIsIp] = useState(true);

  const nodeFill = isIp ? "#F1EFE8" : "#FAEEDA";
  const nodeStroke = isIp ? "#888780" : "#854F0B";

  return (
    <div className="diagram-fragment py-4">
      <div className="flex flex-wrap gap-2 pb-4">
        <button
          type="button"
          className={`df-mode-btn ${isIp ? "df-active" : ""}`}
          onClick={() => setIsIp(true)}
        >
          IP mode (recommended)
        </button>
        <button
          type="button"
          className={`df-mode-btn ${!isIp ? "df-active" : ""}`}
          onClick={() => setIsIp(false)}
        >
          Instance mode (legacy)
        </button>
      </div>

      <div className="df-svg-canvas">
      <svg width="100%" viewBox="0 0 680 520" role="img" className="max-w-full">
        <title>EKS NLB traffic flow diagram</title>
        <desc>
          Traffic từ Web/Mobile clients qua NLB vào EKS pods, so sánh IP mode và
          Instance mode
        </desc>
        <defs>
          <marker
            id="tf-arr"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path
              d="M2 1L8 5L2 9"
              fill="none"
              stroke="context-stroke"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </marker>
        </defs>

        <rect
          x="30"
          y="30"
          width="130"
          height="150"
          rx="10"
          fill="#E6F1FB"
          stroke="#185FA5"
          strokeWidth="0.5"
        />
        <text
          x="95"
          y="52"
          textAnchor="middle"
          fontSize="11"
          fontWeight="500"
          fill="#0C447C"
          fontFamily="var(--font-sans)"
        >
          Clients
        </text>
        <text x="95" y="70" textAnchor="middle" fontSize="11" fill="#185FA5" fontFamily="var(--font-sans)">
          Web browser
        </text>
        <text x="95" y="86" textAnchor="middle" fontSize="11" fill="#185FA5" fontFamily="var(--font-sans)">
          Mobile app
        </text>
        <text x="95" y="102" textAnchor="middle" fontSize="11" fill="#185FA5" fontFamily="var(--font-sans)">
          API caller
        </text>
        <text x="95" y="118" textAnchor="middle" fontSize="11" fill="#185FA5" fontFamily="var(--font-sans)">
          gRPC client
        </text>
        <text x="95" y="140" textAnchor="middle" fontSize="10" fill="#378ADD" fontFamily="var(--font-sans)">
          Internet / VPC
        </text>

        <rect x="260" y="60" width="100" height="60" rx="8" fill="#EEEDFE" stroke="#534AB7" strokeWidth="0.5" />
        <text x="310" y="85" textAnchor="middle" fontSize="13" fontWeight="500" fill="#3C3489" fontFamily="var(--font-sans)">
          NLB
        </text>
        <text x="310" y="103" textAnchor="middle" fontSize="10" fill="#534AB7" fontFamily="var(--font-sans)">
          AWS Load Balancer
        </text>

        <line x1="160" y1="90" x2="258" y2="90" stroke="#378ADD" strokeWidth="1.5" markerEnd="url(#tf-arr)" />
        <text x="209" y="83" textAnchor="middle" fontSize="10" fill="#185FA5" fontFamily="var(--font-sans)">
          TCP/TLS
        </text>

        <rect
          x="230"
          y="150"
          width="430"
          height="340"
          rx="14"
          fill="none"
          stroke="#888780"
          strokeWidth="0.5"
          strokeDasharray="5 3"
        />
        <text x="250" y="170" fontSize="11" fontWeight="500" fill="#5F5E5A" fontFamily="var(--font-sans)">
          EKS Cluster (VPC)
        </text>

        <rect
          x="240"
          y="178"
          width="420"
          height="106"
          rx="10"
          fill="none"
          stroke="#1D9E75"
          strokeWidth="0.5"
          strokeDasharray="4 3"
        />
        <text x="258" y="196" fontSize="10" fill="#0F6E56" fontFamily="var(--font-sans)">
          AZ-a
        </text>

        <rect
          x="240"
          y="288"
          width="420"
          height="106"
          rx="10"
          fill="none"
          stroke="#1D9E75"
          strokeWidth="0.5"
          strokeDasharray="4 3"
        />
        <text x="258" y="306" fontSize="10" fill="#0F6E56" fontFamily="var(--font-sans)">
          AZ-b
        </text>

        <rect id="node-a" x="420" y="183" width="110" height="96" rx="8" fill={nodeFill} stroke={nodeStroke} strokeWidth="0.5" />
        <text x="475" y="202" textAnchor="middle" fontSize="11" fontWeight="500" fill="#633806" fontFamily="var(--font-sans)">
          EC2 Node
        </text>
        <text x="475" y="218" textAnchor="middle" fontSize="10" fill="#854F0B" fontFamily="var(--font-sans)">
          AZ-a
        </text>
        <text
          x="475"
          y="234"
          textAnchor="middle"
          fontSize="9"
          fill="#854F0B"
          fontFamily="var(--font-sans)"
          style={{ display: isIp ? "none" : undefined }}
        >
          kube-proxy
        </text>
        <text
          x="475"
          y="248"
          textAnchor="middle"
          fontSize="9"
          fill="#854F0B"
          fontFamily="var(--font-sans)"
          style={{ display: isIp ? "none" : undefined }}
        >
          NodePort DNAT
        </text>
        <text
          x="475"
          y="267"
          textAnchor="middle"
          fontSize="9"
          fill="#854F0B"
          fontFamily="var(--font-sans)"
          style={{ display: isIp ? "none" : undefined }}
        >
          :30080
        </text>

        <rect id="node-b" x="420" y="293" width="110" height="96" rx="8" fill={nodeFill} stroke={nodeStroke} strokeWidth="0.5" />
        <text x="475" y="312" textAnchor="middle" fontSize="11" fontWeight="500" fill="#633806" fontFamily="var(--font-sans)">
          EC2 Node
        </text>
        <text x="475" y="328" textAnchor="middle" fontSize="10" fill="#854F0B" fontFamily="var(--font-sans)">
          AZ-b
        </text>
        <text
          x="475"
          y="344"
          textAnchor="middle"
          fontSize="9"
          fill="#854F0B"
          fontFamily="var(--font-sans)"
          style={{ display: isIp ? "none" : undefined }}
        >
          kube-proxy
        </text>
        <text
          x="475"
          y="358"
          textAnchor="middle"
          fontSize="9"
          fill="#854F0B"
          fontFamily="var(--font-sans)"
          style={{ display: isIp ? "none" : undefined }}
        >
          NodePort DNAT
        </text>
        <text
          x="475"
          y="377"
          textAnchor="middle"
          fontSize="9"
          fill="#854F0B"
          fontFamily="var(--font-sans)"
          style={{ display: isIp ? "none" : undefined }}
        >
          :30080
        </text>

        <rect x="608" y="172" width="38" height="28" rx="5" fill="#E1F5EE" stroke="#0F6E56" strokeWidth="0.5" />
        <text x="627" y="190" textAnchor="middle" fontSize="9" fill="#085041" fontFamily="var(--font-sans)">
          Pod
        </text>
        <rect x="608" y="206" width="38" height="28" rx="5" fill="#E1F5EE" stroke="#0F6E56" strokeWidth="0.5" />
        <text x="627" y="224" textAnchor="middle" fontSize="9" fill="#085041" fontFamily="var(--font-sans)">
          Pod
        </text>
        <text x="627" y="246" textAnchor="middle" fontSize="9" fill="#0F6E56" fontFamily="var(--font-sans)">
          AZ-a
        </text>

        <rect x="608" y="282" width="38" height="28" rx="5" fill="#E1F5EE" stroke="#0F6E56" strokeWidth="0.5" />
        <text x="627" y="300" textAnchor="middle" fontSize="9" fill="#085041" fontFamily="var(--font-sans)">
          Pod
        </text>
        <rect x="608" y="316" width="38" height="28" rx="5" fill="#E1F5EE" stroke="#0F6E56" strokeWidth="0.5" />
        <text x="627" y="334" textAnchor="middle" fontSize="9" fill="#085041" fontFamily="var(--font-sans)">
          Pod
        </text>
        <text x="627" y="356" textAnchor="middle" fontSize="9" fill="#0F6E56" fontFamily="var(--font-sans)">
          AZ-b
        </text>

        <g style={{ display: isIp ? "none" : undefined }}>
          <path
            d="M 360 90 L 360 200 L 418 200"
            fill="none"
            stroke="#BA7517"
            strokeWidth="1.2"
            strokeDasharray="4 3"
            markerEnd="url(#tf-arr)"
          />
          <path
            d="M 360 90 L 360 310 L 418 310"
            fill="none"
            stroke="#BA7517"
            strokeWidth="1.2"
            strokeDasharray="4 3"
            markerEnd="url(#tf-arr)"
          />
          <path
            d="M 530 200 L 606 186"
            fill="none"
            stroke="#E24B4A"
            strokeWidth="1"
            strokeDasharray="3 3"
            markerEnd="url(#tf-arr)"
          />
          <path
            d="M 530 200 L 606 300"
            fill="none"
            stroke="#E24B4A"
            strokeWidth="1"
            strokeDasharray="3 3"
            markerEnd="url(#tf-arr)"
          />
          <path d="M 530 310 L 606 318" fill="none" stroke="#639922" strokeWidth="1" markerEnd="url(#tf-arr)" />
          <path d="M 530 310 L 606 330" fill="none" stroke="#639922" strokeWidth="1" markerEnd="url(#tf-arr)" />
          <text x="410" y="193" fontSize="9" fill="#854F0B" fontFamily="var(--font-sans)">
            NodePort
          </text>
          <text x="548" y="245" fontSize="9" fill="#E24B4A" fontFamily="var(--font-sans)">
            cross-AZ!
          </text>
        </g>

        <g style={{ display: isIp ? undefined : "none" }}>
          <path
            d="M 360 90 L 360 186 L 606 186"
            fill="none"
            stroke="#1D9E75"
            strokeWidth="1.2"
            markerEnd="url(#tf-arr)"
          />
          <path
            d="M 360 90 L 360 220 L 606 220"
            fill="none"
            stroke="#1D9E75"
            strokeWidth="1.2"
            markerEnd="url(#tf-arr)"
          />
          <path
            d="M 360 90 L 360 296 L 606 296"
            fill="none"
            stroke="#1D9E75"
            strokeWidth="1.2"
            markerEnd="url(#tf-arr)"
          />
          <path
            d="M 360 90 L 360 330 L 606 330"
            fill="none"
            stroke="#1D9E75"
            strokeWidth="1.2"
            markerEnd="url(#tf-arr)"
          />
        </g>

        <g style={{ display: isIp ? undefined : "none" }}>
          <circle
            className="df-pkt"
            r={5}
            fill="#1D9E75"
            style={
              {
                offsetPath: "path('M 155 90 L 310 90 L 310 186 L 608 186')",
                offsetDistance: "0%",
                ["--dur" as string]: "2s",
              } as CSSProperties
            }
          />
          <circle
            className="df-pkt2"
            r={5}
            fill="#1D9E75"
            style={
              {
                offsetPath: "path('M 155 90 L 310 90 L 310 220 L 608 220')",
                offsetDistance: "0%",
                ["--dur2" as string]: "2.3s",
                ["--delay" as string]: "0.6s",
              } as CSSProperties
            }
          />
          <circle
            className="df-pkt3"
            r={5}
            fill="#1D9E75"
            style={
              {
                offsetPath: "path('M 155 90 L 310 90 L 310 296 L 608 296')",
                offsetDistance: "0%",
                ["--dur3" as string]: "2.1s",
                ["--delay3" as string]: "1.1s",
              } as CSSProperties
            }
          />
          <circle
            className="df-pkt4"
            r={5}
            fill="#1D9E75"
            style={
              {
                offsetPath: "path('M 155 90 L 310 90 L 310 330 L 608 330')",
                offsetDistance: "0%",
                ["--dur4" as string]: "1.8s",
                ["--delay4" as string]: "0.3s",
              } as CSSProperties
            }
          />
        </g>

        <g style={{ display: isIp ? "none" : undefined }}>
          <circle
            className="df-pkt"
            r={5}
            fill="#BA7517"
            style={
              {
                offsetPath: "path('M 155 90 L 310 90 L 310 200 L 420 200')",
                offsetDistance: "0%",
                ["--dur" as string]: "1.7s",
              } as CSSProperties
            }
          />
          <circle
            className="df-pkt2"
            r={5}
            fill="#BA7517"
            style={
              {
                offsetPath: "path('M 155 90 L 310 90 L 310 310 L 420 310')",
                offsetDistance: "0%",
                ["--dur2" as string]: "1.9s",
                ["--delay" as string]: "0.5s",
              } as CSSProperties
            }
          />
          <circle
            className="df-pkt3"
            r={5}
            fill="#E24B4A"
            style={
              {
                offsetPath: "path('M 530 200 L 608 296')",
                offsetDistance: "0%",
                ["--dur3" as string]: "1.4s",
                ["--delay3" as string]: "1.2s",
              } as CSSProperties
            }
          />
          <circle
            className="df-pkt5"
            r={5}
            fill="#639922"
            style={
              {
                offsetPath: "path('M 530 310 L 608 318')",
                offsetDistance: "0%",
                ["--dur5" as string]: "1.5s",
                ["--delay5" as string]: "0.8s",
              } as CSSProperties
            }
          />
        </g>

        <circle cx="250" cy="470" r="5" fill="#1D9E75" />
        <text x="260" y="474" fontSize="10" fill="#0F6E56" fontFamily="var(--font-sans)">
          Direct to pod (free)
        </text>
        <circle cx="390" cy="470" r="5" fill="#BA7517" />
        <text x="400" y="474" fontSize="10" fill="#854F0B" fontFamily="var(--font-sans)">
          To node (NodePort)
        </text>
        <circle cx="530" cy="470" r="5" fill="#E24B4A" />
        <text x="540" y="474" fontSize="10" fill="#A32D2D" fontFamily="var(--font-sans)">
          Cross-AZ DNAT
        </text>

        <rect x="260" y="20" width="100" height="34" rx="6" fill="#FAEEDA" stroke="#854F0B" strokeWidth="0.5" />
        <text x="310" y="35" textAnchor="middle" fontSize="10" fontWeight="500" fill="#633806" fontFamily="var(--font-sans)">
          Route53
        </text>
        <text x="310" y="49" textAnchor="middle" fontSize="9" fill="#854F0B" fontFamily="var(--font-sans)">
          DNS resolve
        </text>
        <line x1="310" y1="54" x2="310" y2="60" stroke="#BA7517" strokeWidth="0.5" strokeDasharray="2 2" />
      </svg>
      </div>

      {isIp ? (
        <div className="df-info-card">
          <span className="df-tag df-tag-green">IP mode</span>
          <span className="df-tag df-tag-blue">Recommended</span>
          <span className="df-tag df-tag-purple">AWS LBC required</span>
          <br />
          <br />
          <b>Traffic path:</b> Client → NLB → Pod IP trực tiếp (bypass Node/kube-proxy)
          <br />
          <b>Target type:</b> <code>nlb-target-type: &quot;ip&quot;</code> — NLB register Pod IP vào target group
          <br />
          <br />
          <b>Tại sao dùng:</b>
          <ul className="df-checklist">
            <li>Không có DNAT extra hop qua kube-proxy</li>
            <li>Preserve source IP của client đến tận Pod</li>
            <li>Kết hợp được Zonal Affinity + disable cross-zone LB → AZI hoàn chỉnh</li>
            <li>Latency thấp hơn instance mode</li>
            <li>Dùng tốt cho TCP, UDP, TLS passthrough, gRPC</li>
          </ul>
          <b>Use-case phù hợp:</b> Public API, gRPC services, real-time apps, WebSocket, bất kỳ workload nào cần performance
          cao hoặc muốn optimize inter-AZ cost.
          <br />
          <br />
          <b>Annotation cần thiết:</b>
          <br />
          <code style={{ fontSize: 11, color: "var(--color-text-primary)" }}>
            aws-load-balancer-type: &quot;external&quot;
            <br />
            aws-load-balancer-nlb-target-type: &quot;ip&quot;
          </code>
        </div>
      ) : (
        <div className="df-info-card">
          <span className="df-tag df-tag-amber">Instance mode</span>
          <span className="df-tag df-tag-red">Legacy</span>
          <br />
          <br />
          <b>Traffic path:</b> Client → NLB → NodePort (EC2 Node) → kube-proxy DNAT → Pod
          <br />
          <b>Target type:</b> <code>nlb-target-type: &quot;instance&quot;</code> — NLB register Node IP:NodePort
          <br />
          <br />
          <b>Rủi ro:</b>
          <ul className="df-checklist df-warn-list">
            <li>kube-proxy DNAT có thể route đến Pod ở AZ khác (cross-AZ ẩn!)</li>
            <li>Mất source IP của client (thấy Node IP thay vì client IP)</li>
            <li>
              Phải dùng <code>externalTrafficPolicy: Local</code> để tránh cross-AZ DNAT
            </li>
            <li>Còn thêm hop: Node → Pod, tốn latency</li>
          </ul>
          <b>Khi nào vẫn dùng:</b>
          <ul className="df-checklist">
            <li>Cluster cũ dùng in-tree cloud provider (chưa migrate sang AWS LBC)</li>
            <li>Workload cần NodePort vì lý do legacy</li>
            <li>
              Nếu buộc dùng: thêm <code>externalTrafficPolicy: Local</code> để block cross-AZ DNAT
            </li>
          </ul>
          <b>Annotation:</b>
          <br />
          <code style={{ fontSize: 11, color: "var(--color-text-primary)" }}>
            aws-load-balancer-type: &quot;external&quot;
            <br />
            aws-load-balancer-nlb-target-type: &quot;instance&quot;
            <br />+ externalTrafficPolicy: Local # bắt buộc!
          </code>
        </div>
      )}
    </div>
  );
}
