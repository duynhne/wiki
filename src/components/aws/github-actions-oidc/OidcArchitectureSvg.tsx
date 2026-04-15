/** Kiến trúc GitHub Actions → AWS OIDC — port từ HTML gốc */
function ArrowMarker({
  id,
  fill,
}: {
  id: string;
  fill: string;
}) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill={fill} />
    </marker>
  );
}

export function OidcArchitectureSvg() {
  return (
    <svg width="100%" viewBox="0 0 860 340" xmlns="http://www.w3.org/2000/svg" className="max-h-[min(420px,70vh)]" role="img" aria-label="Sơ đồ kiến trúc GitHub Actions OIDC tới AWS">
      <title>GitHub Actions OIDC — kiến trúc tổng quan</title>
      <defs>
        <ArrowMarker id="oidc-m1" fill="#bc8cff" />
        <ArrowMarker id="oidc-m2" fill="#39d0ae" />
        <ArrowMarker id="oidc-m3" fill="#d29922" />
        <ArrowMarker id="oidc-m4" fill="#388bfd" />
        <ArrowMarker id="oidc-m5" fill="#3fb950" />
        <ArrowMarker id="oidc-m-inner" fill="#8b949e" />
      </defs>

      <rect x="16" y="20" width="240" height="300" rx="10" fill="#161b22" stroke="#30363d" strokeWidth="0.5" />
      <text
        x="136"
        y="42"
        textAnchor="middle"
        fontFamily="ui-sans-serif,system-ui,sans-serif"
        fontSize="11"
        fill="#8b949e"
        fontWeight="600"
        letterSpacing="1"
      >
        GITHUB
      </text>

      <rect x="36" y="60" width="200" height="64" rx="6" fill="#21262d" stroke="#30363d" strokeWidth="0.5" />
      <text
        x="136"
        y="83"
        textAnchor="middle"
        fontFamily="ui-sans-serif,system-ui,sans-serif"
        fontSize="13"
        fill="#e6edf3"
        fontWeight="600"
      >
        GitHub Actions Runner
      </text>
      <text
        x="136"
        y="100"
        textAnchor="middle"
        fontFamily="ui-sans-serif,system-ui,sans-serif"
        fontSize="11"
        fill="#8b949e"
      >
        runs your workflow job
      </text>
      <text
        x="136"
        y="115"
        textAnchor="middle"
        fontFamily="ui-sans-serif,system-ui,sans-serif"
        fontSize="11"
        fill="#3fb950"
      >
        ▶ workflow.yml
      </text>

      <rect x="36" y="160" width="200" height="60" rx="6" fill="#2a1a50" stroke="#5a3a9a" strokeWidth="0.5" />
      <text
        x="136"
        y="181"
        textAnchor="middle"
        fontFamily="ui-sans-serif,system-ui,sans-serif"
        fontSize="12"
        fill="#bc8cff"
        fontWeight="600"
      >
        OIDC Token (JWT)
      </text>
      <text
        x="136"
        y="197"
        textAnchor="middle"
        fontFamily="ui-sans-serif,system-ui,sans-serif"
        fontSize="11"
        fill="#8b8ab8"
      >
        repo · branch · job · sha
      </text>
      <text
        x="136"
        y="211"
        textAnchor="middle"
        fontFamily="ui-sans-serif,system-ui,sans-serif"
        fontSize="10"
        fill="#6a6a88"
      >
        ký bởi GitHub, hết hạn ~5min
      </text>

      <line
        x1="136"
        y1="124"
        x2="136"
        y2="158"
        className="oidc-flow-inner"
        markerEnd="url(#oidc-m-inner)"
      />
      <text x="146" y="144" fontFamily="ui-sans-serif,system-ui,sans-serif" fontSize="10" fill="#8b949e">
        tạo
      </text>

      <rect x="344" y="20" width="500" height="300" rx="10" fill="#0d1a12" stroke="#1e3a24" strokeWidth="0.5" />
      <text
        x="594"
        y="42"
        textAnchor="middle"
        fontFamily="ui-sans-serif,system-ui,sans-serif"
        fontSize="11"
        fill="#8b949e"
        fontWeight="600"
        letterSpacing="1"
      >
        AWS
      </text>

      <rect x="364" y="56" width="180" height="72" rx="6" fill="#0a2d27" stroke="#0f5040" strokeWidth="0.5" />
      <text
        x="454"
        y="76"
        textAnchor="middle"
        fontFamily="ui-sans-serif,system-ui,sans-serif"
        fontSize="12"
        fill="#39d0ae"
        fontWeight="600"
      >
        IAM Identity Provider
      </text>
      <text
        x="454"
        y="93"
        textAnchor="middle"
        fontFamily="ui-sans-serif,system-ui,sans-serif"
        fontSize="11"
        fill="#8b949e"
      >
        xác thực OIDC token
      </text>
      <text
        x="454"
        y="109"
        textAnchor="middle"
        fontFamily="ui-sans-serif,system-ui,sans-serif"
        fontSize="10"
        fill="#8b949e"
      >
        URL: token.actions.githubusercontent.com
      </text>

      <rect x="364" y="176" width="180" height="72" rx="6" fill="#2d1f06" stroke="#5a3f10" strokeWidth="0.5" />
      <text
        x="454"
        y="196"
        textAnchor="middle"
        fontFamily="ui-sans-serif,system-ui,sans-serif"
        fontSize="12"
        fill="#d29922"
        fontWeight="600"
      >
        IAM Role
      </text>
      <text
        x="454"
        y="213"
        textAnchor="middle"
        fontFamily="ui-sans-serif,system-ui,sans-serif"
        fontSize="11"
        fill="#8b949e"
      >
        trust policy + permissions
      </text>
      <text
        x="454"
        y="229"
        textAnchor="middle"
        fontFamily="ui-sans-serif,system-ui,sans-serif"
        fontSize="10"
        fill="#8b949e"
      >
        chỉ cho repo:org/repo:ref:refs/heads/*
      </text>

      <rect x="608" y="116" width="180" height="72" rx="6" fill="#0d2847" stroke="#1a4a7a" strokeWidth="0.5" />
      <text
        x="698"
        y="140"
        textAnchor="middle"
        fontFamily="ui-sans-serif,system-ui,sans-serif"
        fontSize="12"
        fill="#388bfd"
        fontWeight="600"
      >
        AWS STS
      </text>
      <text
        x="698"
        y="157"
        textAnchor="middle"
        fontFamily="ui-sans-serif,system-ui,sans-serif"
        fontSize="11"
        fill="#8b949e"
      >
        AssumeRoleWithWebIdentity
      </text>
      <text
        x="698"
        y="173"
        textAnchor="middle"
        fontFamily="ui-sans-serif,system-ui,sans-serif"
        fontSize="10"
        fill="#8b949e"
      >
        cấp temp credentials (~15min)
      </text>

      <rect x="608" y="232" width="180" height="52" rx="6" fill="#21262d" stroke="#30363d" strokeWidth="0.5" />
      <text
        x="698"
        y="256"
        textAnchor="middle"
        fontFamily="ui-sans-serif,system-ui,sans-serif"
        fontSize="12"
        fill="#e6edf3"
        fontWeight="600"
      >
        AWS Resources
      </text>
      <text
        x="698"
        y="272"
        textAnchor="middle"
        fontFamily="ui-sans-serif,system-ui,sans-serif"
        fontSize="11"
        fill="#8b949e"
      >
        S3 · ECR · EKS · …
      </text>

      <path
        d="M258 190 Q300 190 330 130 L362 110"
        className="oidc-flow-anim oidc-flow-step1"
        markerEnd="url(#oidc-m1)"
      />
      <text x="290" y="147" fontFamily="ui-sans-serif,system-ui,sans-serif" fontSize="10" fill="#bc8cff" fontWeight="600">
        ① gửi JWT token
      </text>

      <line
        x1="454"
        y1="128"
        x2="454"
        y2="174"
        className="oidc-flow-anim oidc-flow-step2"
        markerEnd="url(#oidc-m2)"
      />
      <text x="460" y="155" fontFamily="ui-sans-serif,system-ui,sans-serif" fontSize="10" fill="#39d0ae" fontWeight="600">
        ② trust OK
      </text>

      <line
        x1="544"
        y1="212"
        x2="606"
        y2="180"
        className="oidc-flow-anim oidc-flow-step3"
        markerEnd="url(#oidc-m3)"
      />
      <text x="556" y="195" fontFamily="ui-sans-serif,system-ui,sans-serif" fontSize="10" fill="#d29922" fontWeight="600">
        ③ assume role
      </text>

      <path
        d="M698 116 Q698 40 270 100 L258 102"
        className="oidc-flow-anim oidc-flow-step4"
        markerEnd="url(#oidc-m4)"
      />
      <text x="490" y="60" fontFamily="ui-sans-serif,system-ui,sans-serif" fontSize="10" fill="#388bfd" fontWeight="600">
        ④ trả về temp creds (15min)
      </text>

      <path
        d="M258 175 Q320 175 340 258 L606 258"
        className="oidc-flow-anim oidc-flow-step5"
        markerEnd="url(#oidc-m5)"
      />
      <text x="390" y="290" fontFamily="ui-sans-serif,system-ui,sans-serif" fontSize="10" fill="#3fb950" fontWeight="600">
        ⑤ gọi API với temp creds
      </text>

      <line x1="698" y1="188" x2="698" y2="230" className="oidc-flow-bridge" />
    </svg>
  );
}
