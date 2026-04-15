import { LearnHubLinkList } from "@/components/layout/LearnHubLinkList";
import { LearnPageHeader } from "@/components/layout/LearnPageHeader";
import { breadcrumbHubAws } from "@/config/awsBreadcrumbs";
import { AWS_HUB_LINKS } from "@/config/awsHubLinks";

export default function AwsIndexPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <LearnPageHeader
        breadcrumb={breadcrumbHubAws}
        title="AWS"
        description="EKS + NLB, GitHub Actions OIDC vào AWS, và diagram từng luồng — mở rộng thêm bài AWS sau."
      />
      <LearnHubLinkList items={AWS_HUB_LINKS} />
    </div>
  );
}
