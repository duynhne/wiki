import type { Metadata } from "next";
import { ThreeAzCostDiagram } from "@/components/aws/eks-nlb/diagrams/three-az-cost/ThreeAzCostDiagram";
import { DiagramDocShell } from "@/components/aws/eks-nlb/diagrams/DiagramDocShell";

export const metadata: Metadata = {
  title: "3-AZ NLB cost (top-down)",
};

export default function ThreeAzCostPage() {
  return (
    <DiagramDocShell
      title="EKS NLB — 3 Availability Zones (top-down + cost)"
      description="Clients → Route53 → NLB → ENI theo từng AZ, annotation chi phí và hai chế độ IP / instance."
      breadcrumbCurrent="3-AZ NLB cost (top-down)"
    >
      <ThreeAzCostDiagram />
    </DiagramDocShell>
  );
}
