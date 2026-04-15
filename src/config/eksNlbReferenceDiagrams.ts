/** Trang `/aws/eks-nlb` — khối "Diagram tham khảo" chia theo chủ đề */

export interface EksNlbReferenceDiagramLink {
  href: string;
  label: string;
}

export interface EksNlbReferenceDiagramSection {
  id: string;
  title: string;
  description: string;
  links: EksNlbReferenceDiagramLink[];
}

export const EKS_NLB_REFERENCE_DIAGRAM_SECTIONS: EksNlbReferenceDiagramSection[] = [
  {
    id: "flow-topology",
    title: "Luồng NLB và topology",
    description:
      "So sánh IP mode vs instance, và cost Route53 → NLB → ENI/pod trên nhiều AZ (top-down).",
    links: [
      {
        href: "/aws/traffic-flow",
        label: "NLB traffic flow (IP vs instance)",
      },
      {
        href: "/aws/3az-cost",
        label: "3-AZ top-down cost",
      },
    ],
  },
  {
    id: "inter-az",
    title: "Chi phí theo kịch bản AZ",
    description: "Các scenario client / NLB / target cùng AZ hay khác AZ — chỗ phát sinh $0.02/GB.",
    links: [
      {
        href: "/aws/inter-az",
        label: "NLB inter-AZ scenarios",
      },
    ],
  },
  {
    id: "dns-affinity",
    title: "DNS và affinity",
    description: "CoreDNS topology vs Route53 zonal — tránh query/pod cross-AZ không cần thiết.",
    links: [
      {
        href: "/aws/coredns-route53",
        label: "CoreDNS vs Route53 affinity",
      },
    ],
  },
];

/** Hub `/aws` — danh sách phẳng (guide + từng diagram), đồng bộ với khối tham khảo trên `/aws/eks-nlb` */

export interface AwsEksNlbHubLink {
  href: string;
  title: string;
  description: string;
}

const AWS_EKS_NLB_GUIDE_HUB: AwsEksNlbHubLink = {
  href: "/aws/eks-nlb",
  title: "Guide — Tối ưu Cross-AZ",
  description: "Use case, YAML, diagram tham khảo trong cùng trang",
};

export const AWS_EKS_NLB_HUB_LINKS: AwsEksNlbHubLink[] = [
  AWS_EKS_NLB_GUIDE_HUB,
  ...EKS_NLB_REFERENCE_DIAGRAM_SECTIONS.flatMap((section) =>
    section.links.map((link) => ({
      href: link.href,
      title: link.label,
      description: section.description,
    })),
  ),
];
