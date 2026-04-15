"use client";

import parse from "html-react-parser";
import { useState } from "react";
import { INTER_AZ_LABELS, INTER_AZ_SCENARIOS } from "./interAzScenarios";

export function InterAzCostDiagram() {
  const [active, setActive] = useState(0);

  return (
    <div className="diagram-fragment diagram-inter-az">
      <div className="df-wrap">
        <div className="df-tabs">
          {INTER_AZ_LABELS.map((label, i) => (
            <button
              key={label}
              type="button"
              className={`df-tab ${active === i ? "df-active" : ""}`}
              onClick={() => setActive(i)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="df-legend">
          <div className="df-legend-item">
            <div className="df-legend-dot" style={{ background: "#3B8BD4" }} />
            Client / Pod
          </div>
          <div className="df-legend-item">
            <div className="df-legend-dot" style={{ background: "#7F77DD" }} />
            NLB
          </div>
          <div className="df-legend-item">
            <div className="df-legend-dot" style={{ background: "#1D9E75" }} />
            Target
          </div>
          <div className="df-legend-item">
            <div className="df-legend-dot" style={{ background: "#E24B4A" }} />
            Cross-AZ traffic (tốn tiền)
          </div>
          <div className="df-legend-item">
            <div className="df-legend-dot" style={{ background: "#639922" }} />
            Same-AZ traffic (free)
          </div>
        </div>

        <div className="df-svg-canvas">{parse(INTER_AZ_SCENARIOS[active])}</div>
      </div>
    </div>
  );
}
