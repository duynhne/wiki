export const OIDC_COMPARISON_ROWS: { criterion: string; staticKey: string; oidc: string }[] = [
  {
    criterion: "Lưu secret ở đâu",
    staticKey: "GitHub Secrets – tồn tại vĩnh viễn",
    oidc: "Không cần lưu – tạo mới mỗi job",
  },
  {
    criterion: "Rủi ro bị lộ",
    staticKey: "Cao – key xài mãi nếu bị leak",
    oidc: "Rất thấp – token hết hạn sau ~15 phút",
  },
  {
    criterion: "Rotate credential",
    staticKey: "Phải làm thủ công định kỳ",
    oidc: "Tự động – mỗi job là 1 credential mới",
  },
  {
    criterion: "Audit trail",
    staticKey: "Khó truy vết ai, job nào xài key",
    oidc: "CloudTrail ghi rõ: repo + branch + job",
  },
];

export type OidcGlossaryId = "gha" | "oidc" | "idp" | "role" | "sts";

export const OIDC_GLOSSARY: Record<
  OidcGlossaryId,
  {
    name: string;
    tag: string;
    title: string;
    why: string;
    color: string;
    bodyHtml: string;
  }
> = {
  gha: {
    name: "GitHub Actions",
    tag: "Bên yêu cầu quyền",
    title: "▶  GitHub Actions Runner",
    why: "Ai đang yêu cầu quyền?",
    color: "#3fb950",
    bodyHtml: `Runner là môi trường thực thi workflow của bạn. Khi job bắt đầu, runner không có quyền AWS nào cả — nó chỉ có thể <strong>yêu cầu</strong> quyền thông qua OIDC.<br/><br/>
Runner biết mình là gì: repo nào, branch nào, commit nào, job nào. Toàn bộ context này được đưa vào OIDC token để AWS có thể phán xét "cho phép hay không".`,
  },
  oidc: {
    name: "OIDC Token",
    tag: "JWT chứng minh danh tính",
    title: "ID  OIDC Token (JWT)",
    why: 'Bằng chứng chứng minh "tôi là ai"',
    color: "#bc8cff",
    bodyHtml: `JWT (JSON Web Token) là một chuỗi base64 gồm 3 phần: header.payload.signature.<br/><br/>
GitHub ký token bằng private key của họ. AWS (qua IAM Identity Provider) có public key của GitHub để verify chữ ký — đảm bảo token không bị làm giả.<br/><br/>
<strong>Quan trọng:</strong> Token chỉ sống ~5 phút. Dù bị intercept cũng vô dụng khi hết hạn. Không có static secret nào tồn tại trong hệ thống.`,
  },
  idp: {
    name: "IAM Identity Provider",
    tag: "Cầu nối tin tưởng",
    title: "⬡  IAM Identity Provider",
    why: "AWS có tin tưởng GitHub không?",
    color: "#39d0ae",
    bodyHtml: `Identity Provider (IdP) là nơi bạn đăng ký với AWS: "Tôi tin tưởng các token được ký bởi GitHub tại địa chỉ này".<br/><br/>
Khi setup, bạn cung cấp:<br/>
• <strong>URL:</strong> https://token.actions.githubusercontent.com<br/>
• <strong>Thumbprint:</strong> fingerprint của TLS certificate GitHub dùng (AWS có thể cập nhật — tra tài liệu AWS/GitHub khi rotate)<br/>
• <strong>Audience:</strong> sts.amazonaws.com<br/><br/>
Sau đó, mỗi khi GitHub gửi JWT, STS sẽ verify chữ ký token bằng public key lấy từ URL này.`,
  },
  role: {
    name: "IAM Role",
    tag: "Tập hợp quyền",
    title: "◈  IAM Role",
    why: "Được phép làm gì?",
    color: "#d29922",
    bodyHtml: `IAM Role có 2 phần quan trọng:<br/><br/>
<strong>1. Trust Policy (ai được assume role này?)</strong><br/>
Định nghĩa điều kiện: chỉ GitHub Actions từ repo cụ thể, branch cụ thể mới được assume. Đây là hàng rào bảo mật chính.<br/><br/>
<strong>2. Permission Policy (được làm gì?)</strong><br/>
Định nghĩa quyền thực sự: s3:PutObject, ecr:GetAuthorizationToken, eks:DescribeCluster... Luôn tuân theo Principle of Least Privilege — chỉ cấp đúng những gì job cần.`,
  },
  sts: {
    name: "AWS STS",
    tag: "Cấp quyền tạm thời",
    title: "STS  AWS Security Token Service",
    why: "Ai cấp quyền tạm thời?",
    color: "#388bfd",
    bodyHtml: `STS là dịch vụ trung tâm phát hành temporary credentials. Khi được gọi với AssumeRoleWithWebIdentity:<br/><br/>
1. Verify JWT token (qua IAM IdP)<br/>
2. Kiểm tra Trust Policy của Role<br/>
3. Nếu pass → tạo ra bộ 3: AccessKeyId + SecretAccessKey + SessionToken<br/><br/>
<strong>Credentials này có thời hạn</strong> (mặc định 1h, max 12h). Sau khi hết hạn, hoàn toàn vô dụng — không cần revoke thủ công.`,
  },
};

export const OIDC_GLOSSARY_ORDER: OidcGlossaryId[] = ["gha", "oidc", "idp", "role", "sts"];

export type OidcStep = {
  tab: string;
  title: string;
  desc: string;
  code: string;
  note?: { strong: string; rest: string };
};

export const OIDC_STEPS: OidcStep[] = [
  {
    tab: "Setup",
    title: "Một lần duy nhất: cấu hình AWS phía trước",
    desc: "Bạn tạo IAM Identity Provider + IAM Role trên AWS. Đây là bước setup, không phải runtime.",
    code: `# Terraform / AWS Console
resource "aws_iam_openid_connect_provider" "github" {
  url             = "https://token.actions.githubusercontent.com"
  client_id_list  = ["sts.amazonaws.com"]
  thumbprint_list = ["6938fd4d98bab03faadb97b34396831e3780aea1"]
}

resource "aws_iam_role" "github_actions" {
  name               = "github-actions-deploy"
  assume_role_policy = jsonencode({
    Statement = [{
      Effect    = "Allow"
      Principal = { Federated = aws_iam_openid_connect_provider.github.arn }
      Action    = "sts:AssumeRoleWithWebIdentity"
      Condition = {
        StringLike = {
          # Chỉ cho phép repo cụ thể + branch main
          "token.actions.githubusercontent.com:sub":
            "repo:my-org/my-repo:ref:refs/heads/main"
        }
      }
    }]
  })
}`,
    note: {
      strong: "Tại sao Condition quan trọng?",
      rest: " Nếu bỏ Condition, mọi repo trên GitHub đều có thể assume role này. StringLike với wildcard (*) cho phép bạn giới hạn theo org, repo, branch, hoặc tag.",
    },
  },
  {
    tab: "Trigger",
    title: "Developer push code hoặc trigger workflow",
    desc: "GitHub Actions bắt đầu chạy job. Runner được cấp phát (GitHub-hosted hoặc self-hosted).",
    code: `# .github/workflows/deploy.yml
name: Deploy to AWS

on:
  push:
    branches: [main]

permissions:
  id-token: write    # BẮT BUỘC để request OIDC token
  contents: read

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps: ...`,
    note: {
      strong: "permissions: id-token: write",
      rest: ' là bắt buộc. Nếu thiếu, job sẽ không thể lấy OIDC token và bước configure-aws-credentials sẽ fail với lỗi "credentials could not be loaded".',
    },
  },
  {
    tab: "Token",
    title: "GitHub tạo OIDC Token (JWT) cho job",
    desc: "GitHub Actions tự động tạo một JWT token chứa thông tin về job đang chạy. Token này được ký bởi GitHub.",
    code: `# Payload của OIDC JWT (decode ra xem)
{
  "iss": "https://token.actions.githubusercontent.com",
  "sub": "repo:my-org/my-repo:ref:refs/heads/main",
  "aud": "sts.amazonaws.com",
  "repository": "my-org/my-repo",
  "repository_owner": "my-org",
  "ref": "refs/heads/main",
  "sha": "abc123...",
  "job_workflow_ref": "my-org/my-repo/.github/workflows/deploy.yml@refs/heads/main",
  "exp": 1712345678  # hết hạn sau ~5 phút
}`,
    note: {
      strong: "sub (subject)",
      rest: " là claim quan trọng nhất — AWS dùng claim này để kiểm tra điều kiện trong Trust Policy của IAM Role.",
    },
  },
  {
    tab: "Verify",
    title: "AWS IAM Identity Provider xác thực token",
    desc: 'Action aws-actions/configure-aws-credentials gửi JWT đến STS. STS hỏi IAM Identity Provider: "token này có hợp lệ không?"',
    code: `# Workflow step — action lo hết phần này
- name: Configure AWS Credentials
  uses: aws-actions/configure-aws-credentials@v4
  with:
    role-to-assume: arn:aws:iam::123456789:role/github-actions-deploy
    aws-region: ap-southeast-1

# Bên trong action, nó làm:
# 1. Lấy OIDC token từ GitHub runtime API
# 2. Gọi STS AssumeRoleWithWebIdentity
# 3. Truyền token + role ARN`,
    note: {
      strong: "Verify chữ ký JWT",
      rest: " IAM Identity Provider biết public key của GitHub (qua thumbprint) → có thể verify chữ ký JWT mà không cần GitHub phải online khi verify.",
    },
  },
  {
    tab: "Assume",
    title: "STS AssumeRoleWithWebIdentity",
    desc: "STS kiểm tra Trust Policy của IAM Role: token hợp lệ + sub claim khớp điều kiện → cho phép assume role.",
    code: `# STS kiểm tra theo thứ tự:

1. JWT signature hợp lệ? (verify bằng public key của GitHub IDP)
   → ✓ GitHub đã ký token này

2. Token chưa hết hạn?
   → ✓ exp > now

3. aud (audience) đúng không?
   → ✓ "sts.amazonaws.com"

4. sub khớp Trust Policy Condition?
   → ✓ "repo:my-org/my-repo:ref:refs/heads/main"

# Nếu tất cả pass → STS gọi AssumeRoleWithWebIdentity
# và trả về temporary credentials`,
  },
  {
    tab: "Creds",
    title: "STS trả về Temporary Credentials",
    desc: "Runner nhận được 3 giá trị tạm thời. Action tự set vào environment variables, các step sau dùng luôn.",
    code: `# STS response (action set tự động vào env)
AWS_ACCESS_KEY_ID=ASIA...         # bắt đầu bằng ASIA (temp)
AWS_SECRET_ACCESS_KEY=...
AWS_SESSION_TOKEN=...             # BẮT BUỘC có với temp creds

# Thời hạn: mặc định 1 giờ, max 12 giờ
# (config trong role MaxSessionDuration)

# Sau khi hết hạn: key hoàn toàn vô dụng
# Không có cách revoke vì tự expire`,
    note: {
      strong: "AWS_SESSION_TOKEN",
      rest: " là điểm khác biệt với static key. Mọi SDK/CLI của AWS đều cần cả 3 giá trị này khi dùng temporary credentials. Thiếu session token → AuthFailure.",
    },
  },
  {
    tab: "Deploy",
    title: "Job chạy với quyền được phép",
    desc: "Các step sau dùng AWS CLI / SDK bình thường. Credentials tự động expire sau khi job xong.",
    code: `- name: Login to ECR
  run: |
    aws ecr get-login-password --region ap-southeast-1 \\
      | docker login --username AWS \\
        --password-stdin 123456789.dkr.ecr.ap-southeast-1.amazonaws.com

- name: Push Docker image
  run: |
    docker build -t my-app .
    docker tag my-app:latest \\
      123456789.dkr.ecr.ap-southeast-1.amazonaws.com/my-app:latest
    docker push \\
      123456789.dkr.ecr.ap-southeast-1.amazonaws.com/my-app:latest

- name: Deploy to EKS
  run: |
    aws eks update-kubeconfig --name my-cluster --region ap-southeast-1
    kubectl apply -f k8s/`,
  },
];

export const OIDC_CHECKLIST_AWS: { label: string; hint?: string }[] = [
  { label: "Tạo IAM Identity Provider", hint: "URL: token.actions.githubusercontent.com" },
  { label: "Tạo IAM Role với Trust Policy", hint: "Thêm Condition lọc theo repo/branch" },
  { label: "Gắn Permission Policy vào Role", hint: "Principle of least privilege" },
  { label: "Lấy Role ARN", hint: "arn:aws:iam::ACCOUNT:role/NAME" },
];

export const OIDC_CHECKLIST_GITHUB: { label: string; hint?: string }[] = [
  { label: "Thêm permissions: id-token: write", hint: "Ở cấp job hoặc workflow" },
  { label: "Thêm step configure-aws-credentials", hint: "aws-actions/configure-aws-credentials@v4" },
  { label: "Điền role-to-assume ARN", hint: "Không cần lưu key vào Secrets" },
  { label: "Test với aws sts get-caller-identity", hint: "Verify credentials hoạt động" },
];
