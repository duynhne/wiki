"use client";

import parse from "html-react-parser";
import { useState } from "react";
import { PGSQL_FLOWS_SECTIONS } from "./pgsqlFlowsContent";

const LABELS = [
  "🏗️ Kiến trúc tổng quan",
  "📥 INSERT Flow",
  "✏️ UPDATE Flow",
  "🗑️ DELETE Flow",
  "🧬 MVCC Tuple",
];

export function PostgresqlFlowsDiagram() {
  const [active, setActive] = useState(0);

  return (
    <div className="pgsql-flows-root mx-auto w-full max-w-6xl px-4">
      <nav className="nav">
        {LABELS.map((label, i) => (
          <button
            key={label}
            type="button"
            className={active === i ? "active" : ""}
            onClick={() => setActive(i)}
          >
            {label}
          </button>
        ))}
      </nav>
      <div className="pgsql-flows-body">
        <div className="section active">{parse(PGSQL_FLOWS_SECTIONS[active])}</div>
      </div>
    </div>
  );
}
