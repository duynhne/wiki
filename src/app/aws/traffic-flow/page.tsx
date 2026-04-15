import type { Metadata } from "next";
import { TrafficFlowDiagram } from "@/components/aws/eks-nlb/diagrams/TrafficFlowDiagram";
import { DiagramDocShell } from "@/components/aws/eks-nlb/diagrams/DiagramDocShell";

export const metadata: Metadata = {
  title: "NLB traffic flow (IP vs instance)",
};

export default function TrafficFlowPage() {
  return (
    <DiagramDocShell
      title="EKS NLB — Traffic flow (IP mode vs instance mode)"
      description="So sánh đường đi traffic từ client qua NLB tới Pod: IP mode (khuyến nghị) và instance mode (legacy)."
      breadcrumbCurrent="NLB traffic flow (IP vs instance)"
    >
      <TrafficFlowDiagram />
    </DiagramDocShell>
  );
}
