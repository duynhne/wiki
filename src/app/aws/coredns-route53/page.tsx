import type { Metadata } from "next";
import { CorednsRoute53Diagram } from "@/components/aws/eks-nlb/diagrams/CorednsRoute53Diagram";
import { DiagramDocShell } from "@/components/aws/eks-nlb/diagrams/DiagramDocShell";

export const metadata: Metadata = {
  title: "CoreDNS vs Route53 affinity",
};

export default function CorednsRoute53Page() {
  return (
    <DiagramDocShell
      title="CoreDNS vs Route53 — Zonal affinity"
      description="Scenario A: ClusterIP / Topology Aware Routing. Scenario B: Internal NLB + Route53."
      breadcrumbCurrent="CoreDNS vs Route53 affinity"
    >
      <CorednsRoute53Diagram />
    </DiagramDocShell>
  );
}
