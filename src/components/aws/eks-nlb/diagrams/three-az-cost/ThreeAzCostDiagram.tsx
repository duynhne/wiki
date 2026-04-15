"use client";

import parse from "html-react-parser";
import { useState } from "react";
import { THREE_AZ_SVG } from "./threeAzSvg";
import "./three-az-cost.css";

export function ThreeAzCostDiagram() {
  const [isIp, setIsIp] = useState(true);

  return (
    <div
      className={`diagram-fragment py-2 ${isIp ? "df-threeaz-ip" : "df-threeaz-inst"}`}
    >
      <div className="flex flex-wrap gap-2 pb-3">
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

      <div className="df-svg-canvas">{parse(THREE_AZ_SVG)}</div>

      {isIp ? (
        <div className="df-info-box">
          <span className="df-tag-tg">IP mode</span>
          <span className="df-tag-tb">Recommended</span>
          <span className="df-tag-tp">AWS LBC required</span>
          <br />
          <b>Traffic path:</b> Client → Route53 → NLB → NLB ENI (AZ) → Pod IP trực tiếp
          <br />
          <b>Cost breakdown:</b>
          <br />
          &nbsp;&nbsp;• DNS query: <b>$0</b>
          <br />
          &nbsp;&nbsp;• NLB processing: <b>~$0.006/LCU-hr</b>
          <br />
          &nbsp;&nbsp;• Client → NLB ENI <b>cùng AZ</b>: <b>$0</b> (cần bật Zonal Affinity)
          <br />
          &nbsp;&nbsp;• Client → NLB ENI <b>khác AZ</b>: <b>$0.02/GB</b> (nếu không bật Zonal Affinity)
          <br />
          &nbsp;&nbsp;• NLB ENI → Pod <b>cùng AZ</b>: <b>$0</b> (cần tắt Cross-Zone LB)
          <br />
          &nbsp;&nbsp;• NLB ENI → Pod <b>khác AZ</b>: <b>$0.02/GB</b> (nếu Cross-Zone LB bật)
          <br />
          <br />
          <b>Config tối ưu (AZI):</b>
          <br />
          <code>dns_record.client_routing_policy: availability_zone_affinity</code>
          <br />
          <code>load_balancing.cross_zone.enabled: false</code>
          <br />
          <code>nlb-target-type: &quot;ip&quot;</code>
        </div>
      ) : (
        <div className="df-info-box">
          <span className="df-tag-ta">Instance mode</span>
          <span className="df-tag-tr">Legacy</span>
          <br />
          <b>Traffic path:</b> Client → Route53 → NLB → NLB ENI → EC2 Node:NodePort → kube-proxy DNAT → Pod
          <br />
          <b>Cost breakdown:</b>
          <br />
          &nbsp;&nbsp;• NLB → Node <b>cùng AZ</b>: <b>$0</b>
          <br />
          &nbsp;&nbsp;• NLB → Node <b>khác AZ</b>: <b>$0.02/GB</b>
          <br />
          &nbsp;&nbsp;• Node → Pod <b>cùng AZ</b>: <b>$0</b>
          <br />
          &nbsp;&nbsp;• kube-proxy DNAT → Pod <b>khác AZ</b>: <b>$0.02/GB</b> ← ẩn, nguy hiểm!
          <br />
          &nbsp;&nbsp;• Worst case (2x cross-AZ): <b>$0.04/GB</b>
          <br />
          <br />
          <b>Fix bắt buộc nếu dùng instance mode:</b>
          <br />
          <code>externalTrafficPolicy: Local</code> — chặn kube-proxy DNAT cross-AZ
          <br />
          <br />
          <b>Lưu ý:</b> Dù đã tắt Cross-Zone LB trên NLB, kube-proxy vẫn DNAT cross-AZ nếu không set{" "}
          <code>externalTrafficPolicy: Local</code>. Đây là lý do nhiều team tốn tiền mà không biết.
        </div>
      )}
    </div>
  );
}
