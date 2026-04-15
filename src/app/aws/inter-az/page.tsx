import type { Metadata } from "next";
import { InterAzCostDiagram } from "@/components/aws/eks-nlb/diagrams/InterAzCostDiagram";
import { DiagramDocShell } from "@/components/aws/eks-nlb/diagrams/DiagramDocShell";

export const metadata: Metadata = {
  title: "NLB inter-AZ cost scenarios",
};

export default function InterAzPage() {
  return (
    <DiagramDocShell
      title="NLB — Inter-AZ data transfer scenarios"
      description="Cùng AZ, một lần cross-AZ, hai lần cross-AZ, Zonal Affinity, tắt cross-zone LB, và AZI."
      breadcrumbCurrent="NLB inter-AZ cost scenarios"
    >
      <InterAzCostDiagram />
    </DiagramDocShell>
  );
}
