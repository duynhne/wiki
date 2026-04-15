import type { Metadata } from "next";
import { GithubActionsOidcContent } from "@/components/aws/github-actions-oidc/GithubActionsOidcContent";

export const metadata: Metadata = {
  title: "GitHub Actions → AWS (OIDC)",
  description:
    "OIDC/JWT, IAM Identity Provider, IAM Role, STS — không lưu AWS access key trên GitHub; trust policy theo repo và branch.",
};

export default function GithubActionsOidcPage() {
  return <GithubActionsOidcContent />;
}
