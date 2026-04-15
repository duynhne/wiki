/** D2 full overview — port từ flux-operator-kyverno.html; CSS in flux-wiki.css (.flux-d2-arch-svg) */
export function FluxD2FullArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 680 930"
      xmlns="http://www.w3.org/2000/svg"
      className="flux-d2-arch-svg h-auto w-full max-w-[min(680px,100%)] block"
      role="img"
      aria-label="D2 reference architecture full overview"
    >
      <title>D2 reference architecture — staging vs production clusters</title>
<defs>
          <marker id="flux-d2-darr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </marker>
        </defs>
        <text className="dl" x="340" y="16" textAnchor="middle">SOURCE REPOSITORIES — 3 repos · 3 ownership boundaries</text>

        
        <rect x="20"  y="22" width="196" height="96" rx="9" className="r-fleet" strokeWidth="0.5"/>
        <text className="dt" x="118" y="42" textAnchor="middle">d2-fleet</text>
        <text className="ds" x="118" y="58" textAnchor="middle">Platform Team · Cluster Admin</text>
        <text className="ds" x="34"  y="76">· FluxInstance per cluster</text>
        <text className="ds" x="34"  y="91">· ResourceSet templates</text>
        <text className="ds" x="34"  y="106">· InputProvider configs</text>

        
        <rect x="242" y="22" width="196" height="96" rx="9" className="r-infra" strokeWidth="0.5"/>
        <text className="dt" x="340" y="42" textAnchor="middle">d2-infra</text>
        <text className="ds" x="340" y="58" textAnchor="middle">Platform Team · Cluster Admin</text>
        <text className="ds" x="256" y="76">· Kyverno + ClusterPolicies</text>
        <text className="ds" x="256" y="91">· cert-manager · ingress-nginx</text>
        <text className="ds" x="256" y="106">· kube-prometheus-stack</text>

        
        <rect x="464" y="22" width="196" height="96" rx="9" className="r-apps" strokeWidth="0.5"/>
        <text className="dt" x="562" y="42" textAnchor="middle">d2-apps</text>
        <text className="ds" x="562" y="58" textAnchor="middle">Dev Teams · Namespace Admin</text>
        <text className="ds" x="478" y="76">· HelmRelease per service</text>
        <text className="ds" x="478" y="91">· values per environment</text>
        <text className="ds" x="478" y="106">· generic-web/jvm/worker chart</text>

        
        <line x1="118" y1="118" x2="118" y2="146" className="arr-line" markerEnd="url(#flux-d2-darr)"/>
        <line x1="340" y1="118" x2="340" y2="146" className="arr-line" markerEnd="url(#flux-d2-darr)"/>
        <line x1="562" y1="118" x2="562" y2="146" className="arr-line" markerEnd="url(#flux-d2-darr)"/>
        <text className="dl" x="340" y="134" textAnchor="middle">git push / git tag → CI builds OCI artifact + signs with Cosign</text>

        
        <rect x="44"  y="146" width="148" height="24" rx="5" className="r-ci" strokeWidth="0.5"/>
        <text className="ds" x="118" y="158" textAnchor="middle" dominantBaseline="central">flux push artifact</text>
        <rect x="266" y="146" width="148" height="24" rx="5" className="r-ci" strokeWidth="0.5"/>
        <text className="ds" x="340" y="158" textAnchor="middle" dominantBaseline="central">flux push artifact</text>
        <rect x="488" y="146" width="148" height="24" rx="5" className="r-ci" strokeWidth="0.5"/>
        <text className="ds" x="562" y="158" textAnchor="middle" dominantBaseline="central">helm package + push</text>

        
        <line x1="118" y1="170" x2="118" y2="196" className="arr-line" markerEnd="url(#flux-d2-darr)"/>
        <line x1="340" y1="170" x2="340" y2="196" className="arr-line" markerEnd="url(#flux-d2-darr)"/>
        <line x1="562" y1="170" x2="562" y2="196" className="arr-line" markerEnd="url(#flux-d2-darr)"/>

        <rect x="20"  y="196" width="640" height="36" rx="7" className="r-oci" strokeWidth="0.5"/>
        <text className="dt" x="340" y="210" textAnchor="middle" style={{ fontSize: 11 }}>OCI Registry (GHCR / ECR / GAR)</text>
        <text className="ds" x="340" y="225" textAnchor="middle">all artifacts signed with Cosign keyless · Flux verifies before apply</text>

        
        <text className="dl" x="170" y="252" textAnchor="middle">:latest tag → staging</text>
        <text className="dl" x="510" y="252" textAnchor="middle">:latest-stable tag → production</text>
        <line x1="170" y1="232" x2="170" y2="266" className="arr-line" markerEnd="url(#flux-d2-darr)"/>
        <line x1="510" y1="232" x2="510" y2="266" className="arr-line" markerEnd="url(#flux-d2-darr)"/>

        
        <rect x="20"  y="266" width="310" height="312" rx="12" className="r-cluster" strokeWidth="0.5"/>
        <text className="dl" x="36" y="283">STAGING CLUSTER</text>

        <rect x="36"  y="290" width="278" height="34" rx="6" className="r-flux" strokeWidth="0.5"/>
        <text className="dt" x="175" y="302" textAnchor="middle" style={{ fontSize: 11 }}>FluxInstance</text>
        <text className="ds" x="175" y="317" textAnchor="middle">sync: OCIRepository · ref: latest</text>

        <rect x="36"  y="336" width="130" height="34" rx="6" className="r-kyverno" strokeWidth="0.5"/>
        <text className="dt" x="101" y="348" textAnchor="middle" style={{ fontSize: 11 }}>Kyverno</text>
        <text className="ds" x="101" y="363" textAnchor="middle">Audit mode</text>

        <rect x="184" y="336" width="130" height="34" rx="6" className="r-tenant" strokeWidth="0.5"/>
        <text className="dt" x="249" y="348" textAnchor="middle" style={{ fontSize: 11 }}>ResourceSet</text>
        <text className="ds" x="249" y="363" textAnchor="middle">tenant namespaces</text>

        
        <rect x="36"  y="382" width="278" height="50" rx="6" className="r-ephem" strokeWidth="0.5"/>
        <text className="dt" x="175" y="399" textAnchor="middle" style={{ fontSize: 11 }}>Ephemeral environments</text>
        <text className="ds" x="175" y="414" textAnchor="middle">InputProvider polls GitHub PRs</text>
        <text className="ds" x="175" y="428" textAnchor="middle">deploy/flux-preview → auto HelmRelease</text>

        
        <line x1="0" y1="412" x2="36" y2="412" className="pr-arrow" markerEnd="url(#flux-d2-darr)"/>
        <text className="dl" x="-2" y="403" textAnchor="end">PR</text>
        <text className="dl" x="-2" y="416" textAnchor="end">+ label</text>

        <rect x="36"  y="444" width="278" height="34" rx="6" className="r-helm" strokeWidth="0.5"/>
        <text className="dt" x="175" y="456" textAnchor="middle" style={{ fontSize: 11 }}>Microservices</text>
        <text className="ds" x="175" y="471" textAnchor="middle">generic-*-chart · pre-release semver · 1 replica</text>

        <rect x="36"  y="490" width="278" height="26" rx="5" className="r-gray" strokeWidth="0.5"/>
        <text className="ds" x="175" y="503" textAnchor="middle" dominantBaseline="central">FluxReport · PolicyReport</text>

        
        <rect x="350" y="266" width="310" height="312" rx="12" className="r-cluster" strokeWidth="0.5"/>
        <text className="dl" x="366" y="283">PRODUCTION CLUSTER</text>

        <rect x="366" y="290" width="278" height="34" rx="6" className="r-flux" strokeWidth="0.5"/>
        <text className="dt" x="505" y="302" textAnchor="middle" style={{ fontSize: 11 }}>FluxInstance</text>
        <text className="ds" x="505" y="317" textAnchor="middle">sync: OCIRepository · ref: latest-stable</text>

        <rect x="366" y="336" width="130" height="34" rx="6" className="r-kyverno" strokeWidth="0.5"/>
        <text className="dt" x="431" y="348" textAnchor="middle" style={{ fontSize: 11 }}>Kyverno</text>
        <text className="ds" x="431" y="363" textAnchor="middle">Enforce mode</text>

        <rect x="514" y="336" width="130" height="34" rx="6" className="r-tenant" strokeWidth="0.5"/>
        <text className="dt" x="579" y="348" textAnchor="middle" style={{ fontSize: 11 }}>ResourceSet</text>
        <text className="ds" x="579" y="363" textAnchor="middle">tenant namespaces</text>

        
        <rect x="366" y="382" width="278" height="50" rx="6" className="r-time" strokeWidth="0.5"/>
        <text className="dt" x="505" y="399" textAnchor="middle" style={{ fontSize: 11 }}>Time-based delivery</text>
        <text className="ds" x="505" y="414" textAnchor="middle">InputProvider · cron schedule window</text>
        <text className="ds" x="505" y="428" textAnchor="middle">GitRepository pinned to approved SHA</text>

        <rect x="366" y="444" width="278" height="34" rx="6" className="r-helm" strokeWidth="0.5"/>
        <text className="dt" x="505" y="456" textAnchor="middle" style={{ fontSize: 11 }}>Microservices</text>
        <text className="ds" x="505" y="471" textAnchor="middle">generic-*-chart · stable semver · HPA · PDB</text>

        <rect x="366" y="490" width="278" height="26" rx="5" className="r-gray" strokeWidth="0.5"/>
        <text className="ds" x="505" y="503" textAnchor="middle" dominantBaseline="central">FluxReport · PolicyReport · Slack alerts</text>

        
        <line x1="330" y1="412" x2="350" y2="412" className="promote" markerEnd="url(#flux-d2-darr)"/>
        <text className="dl" x="340" y="402" textAnchor="middle">git tag</text>
        <text className="dl" x="340" y="424" textAnchor="middle">v1.x.x</text>

        
        <rect x="20"  y="596" width="640" height="70" rx="9" className="r-obs" strokeWidth="0.5" strokeDasharray="4 3"/>
        <text className="dl" x="36" y="614">OBSERVABILITY LOOP</text>

        <rect x="36"  y="620" width="132" height="34" rx="5" className="r-gray" strokeWidth="0.5"/>
        <text className="dt" x="102" y="632" textAnchor="middle" style={{ fontSize: 10 }}>FluxReport</text>
        <text className="ds" x="102" y="647" textAnchor="middle">component health</text>

        <line x1="168" y1="637" x2="192" y2="637" className="arr-line" markerEnd="url(#flux-d2-darr)"/>

        <rect x="192" y="620" width="132" height="34" rx="5" className="r-kyverno" strokeWidth="0.5"/>
        <text className="dt" x="258" y="632" textAnchor="middle" style={{ fontSize: 10 }}>PolicyReport</text>
        <text className="ds" x="258" y="647" textAnchor="middle">Kyverno violations</text>

        <line x1="324" y1="637" x2="348" y2="637" className="arr-line" markerEnd="url(#flux-d2-darr)"/>

        <rect x="348" y="620" width="150" height="34" rx="5" className="r-time" strokeWidth="0.5"/>
        <text className="dt" x="423" y="632" textAnchor="middle" style={{ fontSize: 10 }}>Flux Notification</text>
        <text className="ds" x="423" y="647" textAnchor="middle">Alert → Slack / PagerDuty</text>

        <line x1="498" y1="637" x2="522" y2="637" className="arr-line" markerEnd="url(#flux-d2-darr)"/>

        <rect x="522" y="620" width="122" height="34" rx="5" className="r-obs" strokeWidth="0.5"/>
        <text className="dt" x="583" y="632" textAnchor="middle" style={{ fontSize: 10 }}>Drift detect</text>
        <text className="ds" x="583" y="647" textAnchor="middle">auto-remediate</text>

        
        <path d="M644 637 Q656 637 656 700 Q656 730 340 730 Q24 730 24 700 Q24 576 36 576" fill="none" stroke="var(--border2)" strokeWidth="0.5" strokeDasharray="3 2" markerEnd="url(#flux-d2-darr)"/>

        
        <rect x="20"  y="742" width="640" height="60" rx="7" fill="none" stroke="var(--border)" strokeWidth="0.5"/>
        <text className="dl" x="36" y="758">LEGEND</text>
        <rect x="36"  y="764" width="8" height="8" rx="1" className="r-fleet"  strokeWidth="0.5"/><text className="ds" x="50"  y="772" dominantBaseline="central">d2-fleet</text>
        <rect x="136" y="764" width="8" height="8" rx="1" className="r-infra"  strokeWidth="0.5"/><text className="ds" x="150" y="772" dominantBaseline="central">d2-infra / Kyverno</text>
        <rect x="294" y="764" width="8" height="8" rx="1" className="r-apps"   strokeWidth="0.5"/><text className="ds" x="308" y="772" dominantBaseline="central">d2-apps</text>
        <rect x="390" y="764" width="8" height="8" rx="1" className="r-helm"   strokeWidth="0.5"/><text className="ds" x="404" y="772" dominantBaseline="central">Generic Helm Charts</text>
        <rect x="560" y="764" width="8" height="8" rx="1" className="r-time"   strokeWidth="0.5"/><text className="ds" x="574" y="772" dominantBaseline="central">Time-based</text>
        <text className="dl" x="36"  y="793">Solid arrow = OCI pull & apply · Dashed arrow = admission validate / observability loop · Green arrow = promote via git tag</text>
    </svg>
  );
}
