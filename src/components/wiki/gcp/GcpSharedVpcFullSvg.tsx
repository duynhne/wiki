/** Shared VPC production diagram — ids prefixed gcp-svpc- (ported from wiki HTML). */
export function GcpSharedVpcFullSvg() {
  return (
    <svg
      viewBox="0 0 1060 820"
      xmlns="http://www.w3.org/2000/svg"
      className="gcp-wiki-svg gcp-shared-vpc-svg h-auto w-full max-w-[min(1060px,100%)] block"
      style={{ fontFamily: "var(--font-wiki-mono), ui-monospace, monospace" }}
      role="img"
      aria-label="Shared VPC host project, subnets, PSC, interconnect"
    >
      <title>Shared VPC full architecture</title>
        <defs>
          <linearGradient id="gcp-svpc-sv1" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4285f4" stopOpacity="0.12"/>
            <stop offset="100%" stopColor="#4285f4" stopOpacity="0.04"/>
          </linearGradient>
          <linearGradient id="gcp-svpc-sv2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#34a853" stopOpacity="0.1"/>
            <stop offset="100%" stopColor="#34a853" stopOpacity="0.03"/>
          </linearGradient>
          <linearGradient id="gcp-svpc-sv3" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00bcd4" stopOpacity="0.1"/>
            <stop offset="100%" stopColor="#00bcd4" stopOpacity="0.03"/>
          </linearGradient>
          <linearGradient id="gcp-svpc-sv4" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.1"/>
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.03"/>
          </linearGradient>
          <marker id="gcp-svpc-svarr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="#4285f4"/>
          </marker>
          <marker id="gcp-svpc-svarr2" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="#34a853"/>
          </marker>
          <marker id="gcp-svpc-svarrd" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="#445566"/>
          </marker>
        </defs>

        
        <rect x="360" y="6" width="340" height="36" rx="3"
              fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
        <text x="530" y="20" textAnchor="middle" fontSize="8.5" fill="#8fa3bf" fontWeight="700">🌍  INTERNET</text>
        <text x="530" y="33" textAnchor="middle" fontSize="7" fill="#445566">Users · Partners · External APIs</text>

        
        <line x1="530" y1="42" x2="530" y2="64" stroke="#4285f4" strokeWidth="1.5" markerEnd="url(#gcp-svpc-svarr)"/>

        
        <rect x="360" y="64" width="340" height="36" rx="3"
              fill="rgba(234,67,53,0.1)" stroke="rgba(234,67,53,0.4)" strokeWidth="1.5"/>
        <text x="430" y="79" textAnchor="middle" fontSize="7.5" fill="#ea4335" fontWeight="700">⚡ Global LB (GLB)</text>
        <text x="430" y="91" textAnchor="middle" fontSize="7" fill="#8fa3bf">EXTERNAL_MANAGED L7</text>
        <text x="590" y="79" textAnchor="middle" fontSize="7.5" fill="#ea4335" fontWeight="700">🛡 Cloud Armor</text>
        <text x="590" y="91" textAnchor="middle" fontSize="7" fill="#8fa3bf">WAF · DDoS · Geo</text>
        <line x1="530" y1="100" x2="530" y2="118" stroke="#4285f4" strokeWidth="1.5" markerEnd="url(#gcp-svpc-svarr)"/>

        
        <rect x="6" y="118" width="1048" height="540" rx="6"
              fill="url(#gcp-svpc-sv1)" stroke="#4285f4" strokeWidth="2"/>
        <text x="530" y="138" textAnchor="middle" fontSize="9" fill="#4285f4" fontWeight="700" letterSpacing="0.1em">HOST PROJECT — prj-prod-net  (Network governance centralized)</text>
        <text x="530" y="152" textAnchor="middle" fontSize="7.5" fill="#8fa3bf">VPC: vpc-prod-shared  ·  Custom mode  ·  Global routing  ·  10.0.0.0/8  ·  No default routes, no auto subnets</text>

        
        
        
        <rect x="18" y="162" width="146" height="72" rx="3"
              fill="rgba(234,67,53,0.08)" stroke="rgba(234,67,53,0.3)" strokeWidth="1"/>
        <text x="91" y="177" textAnchor="middle" fontSize="7.5" fill="#ea4335" fontWeight="700">subnet-lb-proxy</text>
        <text x="91" y="189" textAnchor="middle" fontSize="7" fill="#8fa3bf">10.10.100.0/24</text>
        <text x="91" y="201" textAnchor="middle" fontSize="7" fill="#ea4335">purpose: REGIONAL_</text>
        <text x="91" y="213" textAnchor="middle" fontSize="7" fill="#ea4335">MANAGED_PROXY</text>
        <text x="91" y="225" textAnchor="middle" fontSize="7" fill="#8fa3bf">ILB L7 required</text>

        
        <rect x="174" y="162" width="168" height="72" rx="3"
              fill="rgba(66,133,244,0.1)" stroke="rgba(66,133,244,0.35)" strokeWidth="1.2"/>
        <text x="258" y="177" textAnchor="middle" fontSize="7.5" fill="#4285f4" fontWeight="700">subnet-app</text>
        <text x="258" y="189" textAnchor="middle" fontSize="7" fill="#8fa3bf">10.10.0.0/20  (4096 IPs)</text>
        <text x="258" y="201" textAnchor="middle" fontSize="7" fill="#8fa3bf">GKE nodes + Cloud Run</text>
        <text x="258" y="213" textAnchor="middle" fontSize="7" fill="#4285f4">PGA: ✅  FlowLogs: ✅</text>
        <text x="258" y="225" textAnchor="middle" fontSize="7" fill="#8fa3bf">secondary: pods /17, svc /22</text>

        
        <rect x="352" y="162" width="168" height="72" rx="3"
              fill="rgba(0,188,212,0.1)" stroke="rgba(0,188,212,0.35)" strokeWidth="1.2"/>
        <text x="436" y="177" textAnchor="middle" fontSize="7.5" fill="#00bcd4" fontWeight="700">subnet-data</text>
        <text x="436" y="189" textAnchor="middle" fontSize="7" fill="#8fa3bf">10.10.16.0/20  (4096 IPs)</text>
        <text x="436" y="201" textAnchor="middle" fontSize="7" fill="#8fa3bf">Cloud SQL · Memorystore</text>
        <text x="436" y="213" textAnchor="middle" fontSize="7" fill="#00bcd4">PGA: ✅  FlowLogs: ✅</text>
        <text x="436" y="225" textAnchor="middle" fontSize="7" fill="#8fa3bf">No secondary ranges needed</text>

        
        <rect x="530" y="162" width="152" height="72" rx="3"
              fill="rgba(139,92,246,0.1)" stroke="rgba(139,92,246,0.3)" strokeWidth="1.2"/>
        <text x="606" y="177" textAnchor="middle" fontSize="7.5" fill="#8b5cf6" fontWeight="700">subnet-psc</text>
        <text x="606" y="189" textAnchor="middle" fontSize="7" fill="#8fa3bf">10.10.200.0/28  (16 IPs)</text>
        <text x="606" y="201" textAnchor="middle" fontSize="7" fill="#8fa3bf">PSC consumer endpoints</text>
        <text x="606" y="213" textAnchor="middle" fontSize="7" fill="#8b5cf6">purpose: PRIVATE_SERVICE_</text>
        <text x="606" y="225" textAnchor="middle" fontSize="7" fill="#8b5cf6">CONNECT</text>

        
        <rect x="692" y="162" width="152" height="72" rx="3"
              fill="rgba(251,188,4,0.08)" stroke="rgba(251,188,4,0.3)" strokeWidth="1"/>
        <text x="768" y="177" textAnchor="middle" fontSize="7.5" fill="#fbbc04" fontWeight="700">subnet-nat (optional)</text>
        <text x="768" y="189" textAnchor="middle" fontSize="7" fill="#8fa3bf">10.10.250.0/28</text>
        <text x="768" y="201" textAnchor="middle" fontSize="7" fill="#8fa3bf">Cloud NAT source IPs</text>
        <text x="768" y="213" textAnchor="middle" fontSize="7" fill="#fbbc04">purpose: PRIVATE_NAT</text>
        <text x="768" y="225" textAnchor="middle" fontSize="7" fill="#8fa3bf">Static egress pool</text>

        
        <rect x="854" y="162" width="186" height="72" rx="3"
              fill="rgba(139,92,246,0.07)" stroke="rgba(139,92,246,0.25)" strokeWidth="1"/>
        <text x="947" y="177" textAnchor="middle" fontSize="7.5" fill="#8b5cf6" fontWeight="700">BGP link IPs</text>
        <text x="947" y="189" textAnchor="middle" fontSize="7" fill="#8fa3bf">169.254.x.x/29  (link-local)</text>
        <text x="947" y="201" textAnchor="middle" fontSize="7" fill="#8fa3bf">Interconnect VLAN attach</text>
        <text x="947" y="213" textAnchor="middle" fontSize="7" fill="#8fa3bf">Cloud Router BGP peers</text>
        <text x="947" y="225" textAnchor="middle" fontSize="7" fill="#8fa3bf">Not routable in VPC</text>

        
        <rect x="18" y="244" width="1022" height="30" rx="2"
              fill="rgba(234,67,53,0.05)" stroke="rgba(234,67,53,0.18)" strokeWidth="1"/>
        <text x="530" y="257" textAnchor="middle" fontSize="7.5" fill="#ea4335" fontWeight="700">FIREWALL RULES (VPC-level, tag-based, managed by Host Project team ONLY)</text>
        <text x="530" y="268" textAnchor="middle" fontSize="7" fill="#8fa3bf">deny-all-ingress(65534) · allow-internal(10.0.0.0/8 → tag:internal) · allow-ilb-health(130.211.0.0/22,35.191.0.0/16 → tag:ilb-backend) · allow-iap-ssh(35.235.240.0/20 → tag:ssh) · allow-nat-egress(tag:nat → 0.0.0.0/0)</text>

        
        
        <rect x="18" y="284" width="336" height="362" rx="4"
              fill="url(#gcp-svpc-sv2)" stroke="rgba(52,168,83,0.4)" strokeWidth="1.5"/>
        <text x="186" y="302" textAnchor="middle" fontSize="8.5" fill="#34a853" fontWeight="700">SERVICE PROJECT: prj-prod-app</text>
        <text x="186" y="314" textAnchor="middle" fontSize="7" fill="#8fa3bf">Workloads only · No network admin rights · Uses subnet-app</text>

        
        <rect x="30" y="322" width="150" height="130" rx="3"
              fill="rgba(66,133,244,0.1)" stroke="rgba(66,133,244,0.3)" strokeWidth="1.2"/>
        <text x="105" y="338" textAnchor="middle" fontSize="8" fill="#4285f4" fontWeight="700">GKE Autopilot</text>
        <text x="105" y="351" textAnchor="middle" fontSize="7" fill="#8fa3bf">Cluster: gke-prod-ase1</text>
        <rect x="38" y="358" width="134" height="24" rx="2" fill="rgba(66,133,244,0.15)" stroke="rgba(66,133,244,0.25)" strokeWidth="1"/>
        <text x="105" y="373" textAnchor="middle" fontSize="7" fill="#8fa3bf">go-api pods  10.10.0.x</text>
        <rect x="38" y="386" width="134" height="24" rx="2" fill="rgba(66,133,244,0.15)" stroke="rgba(66,133,244,0.25)" strokeWidth="1"/>
        <text x="105" y="401" textAnchor="middle" fontSize="7" fill="#8fa3bf">api-app pods  10.10.0.x</text>
        <text x="105" y="424" textAnchor="middle" fontSize="7" fill="#8fa3bf">Node IP: subnet-app</text>
        <text x="105" y="437" textAnchor="middle" fontSize="7" fill="#8fa3bf">Pod CIDR: 100.64.0.0/17</text>
        <text x="105" y="450" textAnchor="middle" fontSize="7" fill="#8fa3bf">Svc CIDR: 100.96.0.0/22</text>

        
        <rect x="192" y="322" width="150" height="130" rx="3"
              fill="rgba(52,168,83,0.1)" stroke="rgba(52,168,83,0.3)" strokeWidth="1.2"/>
        <text x="267" y="338" textAnchor="middle" fontSize="8" fill="#34a853" fontWeight="700">Cloud Run</text>
        <text x="267" y="351" textAnchor="middle" fontSize="7" fill="#8fa3bf">VPC egress: ALL_TRAFFIC</text>
        <rect x="200" y="358" width="134" height="24" rx="2" fill="rgba(52,168,83,0.12)" stroke="rgba(52,168,83,0.25)" strokeWidth="1"/>
        <text x="267" y="373" textAnchor="middle" fontSize="7" fill="#8fa3bf">go-api-svc  (private ingress)</text>
        <rect x="200" y="386" width="134" height="24" rx="2" fill="rgba(52,168,83,0.12)" stroke="rgba(52,168,83,0.25)" strokeWidth="1"/>
        <text x="267" y="401" textAnchor="middle" fontSize="7" fill="#8fa3bf">demo-svc  (private ingress)</text>
        <text x="267" y="424" textAnchor="middle" fontSize="7" fill="#8fa3bf">Subnet: subnet-app</text>
        <text x="267" y="437" textAnchor="middle" fontSize="7" fill="#8fa3bf">No external IP</text>
        <text x="267" y="450" textAnchor="middle" fontSize="7" fill="#34a853">NEG → GLB backend</text>

        
        <rect x="30" y="462" width="312" height="44" rx="2"
              fill="rgba(66,133,244,0.06)" stroke="rgba(66,133,244,0.2)" strokeWidth="1"/>
        <text x="186" y="479" textAnchor="middle" fontSize="7.5" fill="#4285f4" fontWeight="700">Internal LB L7 (INTERNAL_MANAGED)</text>
        <text x="186" y="492" textAnchor="middle" fontSize="7" fill="#8fa3bf">10.10.0.50 : 443  ·  Uses subnet-lb-proxy  ·  Routes internal microservice traffic</text>

        
        <rect x="30" y="516" width="150" height="60" rx="3"
              fill="rgba(251,188,4,0.08)" stroke="rgba(251,188,4,0.25)" strokeWidth="1"/>
        <text x="105" y="532" textAnchor="middle" fontSize="7.5" fill="#fbbc04" fontWeight="700">Cloud Functions v2</text>
        <text x="105" y="545" textAnchor="middle" fontSize="7" fill="#8fa3bf">Pub/Sub triggers</text>
        <text x="105" y="558" textAnchor="middle" fontSize="7" fill="#8fa3bf">VPC connector → subnet-app</text>
        <text x="105" y="568" textAnchor="middle" fontSize="7" fill="#8fa3bf">tag: nat (for egress)</text>

        
        <rect x="192" y="516" width="150" height="60" rx="3"
              fill="rgba(52,168,83,0.06)" stroke="rgba(52,168,83,0.2)" strokeWidth="1"/>
        <text x="267" y="532" textAnchor="middle" fontSize="7.5" fill="#34a853" fontWeight="700">Workload Identity</text>
        <text x="267" y="546" textAnchor="middle" fontSize="7" fill="#8fa3bf">go-api-sa → secretmanager</text>
        <text x="267" y="559" textAnchor="middle" fontSize="7" fill="#8fa3bf">gke-sa → storage, ar</text>
        <text x="267" y="570" textAnchor="middle" fontSize="7" fill="#34a853">No SA key files</text>

        
        <rect x="364" y="284" width="336" height="362" rx="4"
              fill="url(#gcp-svpc-sv3)" stroke="rgba(0,188,212,0.4)" strokeWidth="1.5"/>
        <text x="532" y="302" textAnchor="middle" fontSize="8.5" fill="#00bcd4" fontWeight="700">SERVICE PROJECT: prj-prod-data</text>
        <text x="532" y="314" textAnchor="middle" fontSize="7" fill="#8fa3bf">Managed data services · Uses subnet-data · VPC-SC protected</text>

        
        <rect x="376" y="322" width="148" height="130" rx="3"
              fill="rgba(0,188,212,0.1)" stroke="rgba(0,188,212,0.3)" strokeWidth="1.2"/>
        <text x="450" y="338" textAnchor="middle" fontSize="8" fill="#00bcd4" fontWeight="700">Cloud SQL HA</text>
        <text x="450" y="351" textAnchor="middle" fontSize="7" fill="#8fa3bf">PostgreSQL 15</text>
        <rect x="384" y="358" width="132" height="22" rx="2" fill="rgba(0,188,212,0.12)" stroke="rgba(0,188,212,0.25)" strokeWidth="1"/>
        <text x="450" y="373" textAnchor="middle" fontSize="7" fill="#00bcd4">PRIMARY  10.10.16.2</text>
        <rect x="384" y="384" width="132" height="22" rx="2" fill="rgba(0,188,212,0.08)" stroke="rgba(0,188,212,0.2)" strokeWidth="1"/>
        <text x="450" y="399" textAnchor="middle" fontSize="7" fill="#8fa3bf">STANDBY  10.10.16.3  (HA)</text>
        <text x="450" y="418" textAnchor="middle" fontSize="7" fill="#8fa3bf">Private IP only</text>
        <text x="450" y="430" textAnchor="middle" fontSize="7" fill="#8fa3bf">PSC producer attachment</text>
        <text x="450" y="442" textAnchor="middle" fontSize="7" fill="#8fa3bf">CMEK: Cloud KMS key</text>
        <text x="450" y="452" textAnchor="middle" fontSize="7" fill="#00bcd4">Backups: gs://prod-sql-bk</text>

        
        <rect x="536" y="322" width="148" height="130" rx="3"
              fill="rgba(0,188,212,0.1)" stroke="rgba(0,188,212,0.3)" strokeWidth="1.2"/>
        <text x="610" y="338" textAnchor="middle" fontSize="8" fill="#00bcd4" fontWeight="700">Memorystore</text>
        <text x="610" y="351" textAnchor="middle" fontSize="7" fill="#8fa3bf">Redis 7.0 HA</text>
        <rect x="544" y="358" width="132" height="22" rx="2" fill="rgba(0,188,212,0.12)" stroke="rgba(0,188,212,0.25)" strokeWidth="1"/>
        <text x="610" y="373" textAnchor="middle" fontSize="7" fill="#00bcd4">PRIMARY  10.10.16.10</text>
        <rect x="544" y="384" width="132" height="22" rx="2" fill="rgba(0,188,212,0.08)" stroke="rgba(0,188,212,0.2)" strokeWidth="1"/>
        <text x="610" y="399" textAnchor="middle" fontSize="7" fill="#8fa3bf">REPLICA  10.10.16.11</text>
        <text x="610" y="418" textAnchor="middle" fontSize="7" fill="#8fa3bf">Private IP only</text>
        <text x="610" y="430" textAnchor="middle" fontSize="7" fill="#8fa3bf">PSC producer attachment</text>
        <text x="610" y="442" textAnchor="middle" fontSize="7" fill="#8fa3bf">In-transit encryption: ✅</text>
        <text x="610" y="452" textAnchor="middle" fontSize="7" fill="#8fa3bf">AOF persistence: ✅</text>

        
        <rect x="376" y="462" width="312" height="80" rx="3"
              fill="rgba(52,168,83,0.07)" stroke="rgba(52,168,83,0.25)" strokeWidth="1"/>
        <text x="532" y="479" textAnchor="middle" fontSize="8" fill="#34a853" fontWeight="700">☁ Cloud Storage (VPC-SC perimeter)</text>
        <text x="430" y="495" textAnchor="middle" fontSize="7.5" fill="#8fa3bf">gs://prod-app-data</text>
        <text x="430" y="507" textAnchor="middle" fontSize="7" fill="#8fa3bf">Standard · CMEK · UBL</text>
        <text x="430" y="518" textAnchor="middle" fontSize="7" fill="#8fa3bf">Versioning: ✅</text>
        <text x="610" y="495" textAnchor="middle" fontSize="7.5" fill="#8fa3bf">gs://prod-sql-backup</text>
        <text x="610" y="507" textAnchor="middle" fontSize="7" fill="#8fa3bf">Nearline · CMEK · UBL</text>
        <text x="610" y="518" textAnchor="middle" fontSize="7" fill="#8fa3bf">Retention lock: 7d</text>
        <text x="532" y="536" textAnchor="middle" fontSize="7" fill="#ea4335">Access ONLY via PSC endpoint 10.10.200.4 (no public googleapis.com)</text>

        
        <rect x="376" y="552" width="312" height="52" rx="3"
              fill="rgba(66,133,244,0.07)" stroke="rgba(66,133,244,0.2)" strokeWidth="1"/>
        <text x="532" y="569" textAnchor="middle" fontSize="8" fill="#4285f4" fontWeight="700">📊 BigQuery (prj-prod-data)</text>
        <text x="532" y="583" textAnchor="middle" fontSize="7.5" fill="#8fa3bf">Datasets: billing_export · app_analytics · audit_logs</text>
        <text x="532" y="596" textAnchor="middle" fontSize="7" fill="#8fa3bf">VPC-SC protected · Column-level security · Authorized views</text>

        
        <rect x="710" y="284" width="342" height="362" rx="4"
              fill="url(#gcp-svpc-sv4)" stroke="rgba(139,92,246,0.4)" strokeWidth="1.5"/>
        <text x="881" y="302" textAnchor="middle" fontSize="8.5" fill="#8b5cf6" fontWeight="700">SERVICE PROJECT: prj-prod-platform</text>
        <text x="881" y="314" textAnchor="middle" fontSize="7" fill="#8fa3bf">CI/CD · Monitoring · Artifact Registry · DNS</text>

        
        <rect x="722" y="322" width="318" height="110" rx="3"
              fill="rgba(139,92,246,0.08)" stroke="rgba(139,92,246,0.3)" strokeWidth="1.2"/>
        <text x="881" y="339" textAnchor="middle" fontSize="8" fill="#8b5cf6" fontWeight="700">PSC Consumer Endpoints (subnet-psc)</text>
        <text x="735" y="355" fontSize="7.5" fill="#8fa3bf">psc-cloudsql      10.10.200.2  →  Cloud SQL service attachment</text>
        <text x="735" y="369" fontSize="7.5" fill="#8fa3bf">psc-redis         10.10.200.3  →  Memorystore service attachment</text>
        <text x="735" y="383" fontSize="7.5" fill="#8fa3bf">psc-all-apis      10.10.200.4  →  Google APIs (all-apis bundle)</text>
        <text x="735" y="397" fontSize="7.5" fill="#8fa3bf">psc-artifact-reg  10.10.200.5  →  Artifact Registry</text>
        <text x="735" y="411" fontSize="7" fill="#8b5cf6">DNS override: *.googleapis.com → 10.10.200.4  (private zone: dns-hub)</text>
        <text x="735" y="423" fontSize="7" fill="#8b5cf6">DNS override: *.pkg.dev       → 10.10.200.5  (private zone: dns-hub)</text>

        
        <rect x="722" y="442" width="150" height="60" rx="3"
              fill="rgba(234,67,53,0.07)" stroke="rgba(234,67,53,0.22)" strokeWidth="1"/>
        <text x="797" y="458" textAnchor="middle" fontSize="7.5" fill="#ea4335" fontWeight="700">Artifact Registry</text>
        <text x="797" y="471" textAnchor="middle" fontSize="7" fill="#8fa3bf">docker · go-modules</text>
        <text x="797" y="483" textAnchor="middle" fontSize="7" fill="#8fa3bf">CMEK · VPC-SC</text>
        <text x="797" y="494" textAnchor="middle" fontSize="7" fill="#8fa3bf">asia-southeast1</text>

        
        <rect x="880" y="442" width="160" height="60" rx="3"
              fill="rgba(251,188,4,0.08)" stroke="rgba(251,188,4,0.25)" strokeWidth="1"/>
        <text x="960" y="458" textAnchor="middle" fontSize="7.5" fill="#fbbc04" fontWeight="700">Cloud Build</text>
        <text x="960" y="471" textAnchor="middle" fontSize="7" fill="#8fa3bf">Private pool (VPC)</text>
        <text x="960" y="483" textAnchor="middle" fontSize="7" fill="#8fa3bf">→ push to AR</text>
        <text x="960" y="494" textAnchor="middle" fontSize="7" fill="#8fa3bf">→ deploy GKE</text>

        
        <rect x="722" y="512" width="318" height="52" rx="3"
              fill="rgba(52,168,83,0.06)" stroke="rgba(52,168,83,0.18)" strokeWidth="1"/>
        <text x="881" y="528" textAnchor="middle" fontSize="7.5" fill="#34a853" fontWeight="700">Cloud Monitoring · Cloud Logging · SCC</text>
        <text x="881" y="542" textAnchor="middle" fontSize="7" fill="#8fa3bf">Log sink: ALL projects → BigQuery (billing_export) · GCS archive 1yr</text>
        <text x="881" y="553" textAnchor="middle" fontSize="7" fill="#8fa3bf">Dashboards: GKE · Cloud Run · Cloud SQL · Cost per project</text>

        
        <rect x="722" y="574" width="318" height="60" rx="3"
              fill="rgba(66,133,244,0.07)" stroke="rgba(66,133,244,0.2)" strokeWidth="1"/>
        <text x="881" y="590" textAnchor="middle" fontSize="7.5" fill="#4285f4" fontWeight="700">Cloud DNS — dns-hub project</text>
        <text x="735" y="606" fontSize="7" fill="#8fa3bf">Private zone: internal.duynguyen.com  (all VPCs via peering)</text>
        <text x="735" y="618" fontSize="7" fill="#8fa3bf">Fwd zone: corp.duynguyen.local → 192.168.1.53 (on-prem, via Interconnect)</text>
        <text x="735" y="630" fontSize="7" fill="#8fa3bf">PSC zones: googleapis.com, pkg.dev → PSC IPs</text>

        
        <rect x="18" y="654" width="520" height="52" rx="3"
              fill="rgba(251,188,4,0.05)" stroke="rgba(251,188,4,0.2)" strokeWidth="1"/>
        <text x="278" y="671" textAnchor="middle" fontSize="8" fill="#fbbc04" fontWeight="700">Cloud NAT  (asia-southeast1 · Host Project)</text>
        <text x="278" y="685" textAnchor="middle" fontSize="7.5" fill="#8fa3bf">Static IPs: 34.x.x.1, 34.x.x.2  ·  Tags: nat  ·  GKE nodes + Cloud Run → internet (egress only)</text>
        <text x="278" y="697" textAnchor="middle" fontSize="7" fill="#fbbc04">No VM has external IP · Org Policy: vmExternalIpAccess = DENY</text>

        <rect x="548" y="654" width="498" height="52" rx="3"
              fill="rgba(139,92,246,0.05)" stroke="rgba(139,92,246,0.2)" strokeWidth="1"/>
        <text x="797" y="671" textAnchor="middle" fontSize="8" fill="#8b5cf6" fontWeight="700">Cloud Router + Interconnect + HA VPN  (Host Project)</text>
        <text x="797" y="685" textAnchor="middle" fontSize="7.5" fill="#8fa3bf">
          {`Dedicated Interconnect: 2×10Gbps BGP ASN65001 prio:100  ·  HA VPN: 2 tunnels prio:200  ·  Failover <60s`}
        </text>
        <text x="797" y="697" textAnchor="middle" fontSize="7" fill="#8fa3bf">Advertised: 10.10.0.0/16 → on-prem  ·  Received: 192.168.0.0/16 ← on-prem</text>

        

        
        <rect x="6" y="716" width="500" height="56" rx="4"
              fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
        <text x="256" y="733" textAnchor="middle" fontSize="8" fill="#8fa3bf" fontWeight="700">🏢 ON-PREMISES  (192.168.0.0/16)</text>
        <text x="256" y="748" textAnchor="middle" fontSize="7.5" fill="#445566">DNS: 192.168.1.53  ·  Corp devices (BeyondCorp)  ·  LDAP/AD directory</text>
        <text x="256" y="762" textAnchor="middle" fontSize="7" fill="#445566">Dedicated Interconnect colocation: Equinix SG2  ·  BGP ASN: 65002</text>

        <rect x="516" y="716" width="534" height="56" rx="4"
              fill="rgba(234,67,53,0.04)" stroke="rgba(234,67,53,0.15)" strokeWidth="1"/>
        <text x="783" y="733" textAnchor="middle" fontSize="8" fill="#ea4335" fontWeight="700">🔒 ORG-LEVEL CONTROLS</text>
        <text x="783" y="748" textAnchor="middle" fontSize="7.5" fill="#8fa3bf">Org Policies (8 constraints) · Access Policy (VPC-SC) · Billing Budgets · SCC Premium</text>
        <text x="783" y="762" textAnchor="middle" fontSize="7" fill="#8fa3bf">Bootstrap SA: terraform@prj-bootstrap  ·  IAM binding: Org Admin role only on bootstrap</text>

        
        <line x1="354" y1="400" x2="376" y2="400" stroke="#00bcd4" strokeWidth="1.2" strokeDasharray="3,2" markerEnd="url(#gcp-svpc-svarrd)"/>
        <text x="365" y="394" textAnchor="middle" fontSize="6.5" fill="#00bcd4">PSC</text>
        <line x1="354" y1="500" x2="376" y2="500" stroke="#34a853" strokeWidth="1.2" strokeDasharray="3,2" markerEnd="url(#gcp-svpc-svarrd)"/>
        <line x1="710" y1="400" x2="692" y2="400" stroke="#8b5cf6" strokeWidth="1.2" strokeDasharray="3,2" markerEnd="url(#gcp-svpc-svarrd)"/>

        
        <line x1="186" y1="100" x2="186" y2="284" stroke="#4285f4" strokeWidth="1.5" strokeDasharray="4,2" markerEnd="url(#gcp-svpc-svarr)"/>
        <text x="172" y="200" fontSize="6.5" fill="#4285f4">ILB L7</text>
      
    </svg>
  );
}
