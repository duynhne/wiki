"use client";

import parse from "html-react-parser";
import { COREDNS_ROUTE53_HTML } from "./corednsDiagramHtml";

export function CorednsRoute53Diagram() {
  return (
    <div className="diagram-fragment diagram-coredns py-2">
      <div className="df-svg-canvas">{parse(COREDNS_ROUTE53_HTML)}</div>
    </div>
  );
}
