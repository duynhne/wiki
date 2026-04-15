import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/aws/eks-nlb/diagrams/3az-cost",
        destination: "/aws/3az-cost",
        permanent: true,
      },
      {
        source: "/aws/eks-nlb/diagrams/traffic-flow",
        destination: "/aws/traffic-flow",
        permanent: true,
      },
      {
        source: "/aws/eks-nlb/diagrams/inter-az",
        destination: "/aws/inter-az",
        permanent: true,
      },
      {
        source: "/aws/eks-nlb/diagrams/coredns-route53",
        destination: "/aws/coredns-route53",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
