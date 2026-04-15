/** Defense-in-depth layers — ids prefixed gcp-sec- (ported from wiki HTML). */
export function GcpSecurityDefenseSvg() {
  return (
    <svg
      viewBox="0 0 960 520"
      xmlns="http://www.w3.org/2000/svg"
      className="gcp-wiki-svg gcp-security-defense-svg h-auto w-full max-w-[min(960px,100%)] block"
      style={{ fontFamily: "var(--font-wiki-mono), ui-monospace, monospace" }}
      role="img"
      aria-label="GCP defense in depth layers"
    >
      <title>GCP security defense in depth</title>
        <defs>
          <linearGradient id="gcp-sec-layer1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ea4335" stopOpacity="0.18"/>
            <stop offset="100%" stopColor="#ea4335" stopOpacity="0.06"/>
          </linearGradient>
          <linearGradient id="gcp-sec-layer2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fbbc04" stopOpacity="0.14"/>
            <stop offset="100%" stopColor="#fbbc04" stopOpacity="0.05"/>
          </linearGradient>
          <linearGradient id="gcp-sec-layer3" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4285f4" stopOpacity="0.14"/>
            <stop offset="100%" stopColor="#4285f4" stopOpacity="0.05"/>
          </linearGradient>
          <linearGradient id="gcp-sec-layer4" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#34a853" stopOpacity="0.14"/>
            <stop offset="100%" stopColor="#34a853" stopOpacity="0.05"/>
          </linearGradient>
          <linearGradient id="gcp-sec-layer5" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.14"/>
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.05"/>
          </linearGradient>
        </defs>

        
        <rect x="10" y="220" width="80" height="48" rx="3" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
        <text x="50" y="240" textAnchor="middle" fontSize="9" fill="#8fa3bf">🌍</text>
        <text x="50" y="254" textAnchor="middle" fontSize="7.5" fill="#8fa3bf">Internet</text>
        <text x="50" y="265" textAnchor="middle" fontSize="7" fill="#445566">User / Attacker</text>
        <line x1="90" y1="244" x2="118" y2="244" stroke="#445566" strokeWidth="1.5" strokeDasharray="3,2" markerEnd="url(#gcp-sec-arr2)"/>
        <defs><marker id="gcp-sec-arr2" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#445566"/></marker></defs>

        
        <rect x="118" y="30" width="148" height="460" rx="4" fill="url(#gcp-sec-layer1)" stroke="rgba(234,67,53,0.4)" strokeWidth="1.5"/>
        <text x="192" y="50" textAnchor="middle" fontSize="8" fill="#ea4335" fontWeight="700" letterSpacing="0.08em">LAYER 1</text>
        <text x="192" y="63" textAnchor="middle" fontSize="9" fill="#ea4335" fontWeight="700">Cloud Armor</text>
        <text x="192" y="76" textAnchor="middle" fontSize="7.5" fill="#8fa3bf">WAF + DDoS + Geo</text>

        <rect x="130" y="88" width="124" height="32" rx="2" fill="rgba(234,67,53,0.1)" stroke="rgba(234,67,53,0.3)" strokeWidth="1"/>
        <text x="192" y="102" textAnchor="middle" fontSize="7.5" fill="#ea4335" fontWeight="700">OWASP Top 10 rules</text>
        <text x="192" y="114" textAnchor="middle" fontSize="7" fill="#8fa3bf">SQLi · XSS · RCE blocked</text>

        <rect x="130" y="128" width="124" height="32" rx="2" fill="rgba(234,67,53,0.1)" stroke="rgba(234,67,53,0.3)" strokeWidth="1"/>
        <text x="192" y="142" textAnchor="middle" fontSize="7.5" fill="#ea4335" fontWeight="700">Rate limiting</text>
        <text x="192" y="154" textAnchor="middle" fontSize="7" fill="#8fa3bf">1000 req/min per IP</text>

        <rect x="130" y="168" width="124" height="32" rx="2" fill="rgba(234,67,53,0.1)" stroke="rgba(234,67,53,0.3)" strokeWidth="1"/>
        <text x="192" y="182" textAnchor="middle" fontSize="7.5" fill="#ea4335" fontWeight="700">Geo restriction</text>
        <text x="192" y="194" textAnchor="middle" fontSize="7" fill="#8fa3bf">Allow: VN, SG, US only</text>

        <rect x="130" y="208" width="124" height="32" rx="2" fill="rgba(234,67,53,0.1)" stroke="rgba(234,67,53,0.3)" strokeWidth="1"/>
        <text x="192" y="222" textAnchor="middle" fontSize="7.5" fill="#ea4335" fontWeight="700">Adaptive DDoS</text>
        <text x="192" y="234" textAnchor="middle" fontSize="7" fill="#8fa3bf">Auto-detect L3/L4/L7</text>

        <rect x="130" y="248" width="124" height="32" rx="2" fill="rgba(234,67,53,0.08)" stroke="rgba(234,67,53,0.2)" strokeWidth="1"/>
        <text x="192" y="262" textAnchor="middle" fontSize="7.5" fill="#8fa3bf">Preconfigured rules</text>
        <text x="192" y="274" textAnchor="middle" fontSize="7" fill="#445566">ModSecurity CRS 3.3</text>

        <text x="192" y="420" textAnchor="middle" fontSize="7" fill="#ea4335">↳ Attached to GLB</text>
        <text x="192" y="432" textAnchor="middle" fontSize="7" fill="#8fa3bf">backend service</text>
        <text x="192" y="462" textAnchor="middle" fontSize="22" fill="rgba(234,67,53,0.15)">🛡</text>

        
        <line x1="266" y1="244" x2="286" y2="244" stroke="#445566" strokeWidth="1.5" strokeDasharray="3,2" markerEnd="url(#gcp-sec-arr2)"/>

        
        <rect x="286" y="30" width="148" height="460" rx="4" fill="url(#gcp-sec-layer2)" stroke="rgba(251,188,4,0.4)" strokeWidth="1.5"/>
        <text x="360" y="50" textAnchor="middle" fontSize="8" fill="#fbbc04" fontWeight="700" letterSpacing="0.08em">LAYER 2</text>
        <text x="360" y="63" textAnchor="middle" fontSize="9" fill="#fbbc04" fontWeight="700">Identity-Aware Proxy</text>
        <text x="360" y="76" textAnchor="middle" fontSize="7.5" fill="#8fa3bf">Zero-trust app access</text>

        <rect x="298" y="88" width="124" height="32" rx="2" fill="rgba(251,188,4,0.1)" stroke="rgba(251,188,4,0.3)" strokeWidth="1"/>
        <text x="360" y="102" textAnchor="middle" fontSize="7.5" fill="#fbbc04" fontWeight="700">Google identity verify</text>
        <text x="360" y="114" textAnchor="middle" fontSize="7" fill="#8fa3bf">OAuth2 OIDC flow</text>

        <rect x="298" y="128" width="124" height="32" rx="2" fill="rgba(251,188,4,0.1)" stroke="rgba(251,188,4,0.3)" strokeWidth="1"/>
        <text x="360" y="142" textAnchor="middle" fontSize="7.5" fill="#fbbc04" fontWeight="700">IAM Conditions</text>
        <text x="360" y="154" textAnchor="middle" fontSize="7" fill="#8fa3bf">email · group · time-of-day</text>

        <rect x="298" y="168" width="124" height="32" rx="2" fill="rgba(251,188,4,0.1)" stroke="rgba(251,188,4,0.3)" strokeWidth="1"/>
        <text x="360" y="182" textAnchor="middle" fontSize="7.5" fill="#fbbc04" fontWeight="700">Device policy</text>
        <text x="360" y="194" textAnchor="middle" fontSize="7" fill="#8fa3bf">Corp device required (BeyondCorp)</text>

        <rect x="298" y="208" width="124" height="32" rx="2" fill="rgba(251,188,4,0.1)" stroke="rgba(251,188,4,0.3)" strokeWidth="1"/>
        <text x="360" y="222" textAnchor="middle" fontSize="7.5" fill="#fbbc04" fontWeight="700">SSH via IAP tunnel</text>
        <text x="360" y="234" textAnchor="middle" fontSize="7" fill="#8fa3bf">35.235.240.0/20 only</text>

        <text x="360" y="420" textAnchor="middle" fontSize="7" fill="#fbbc04">↳ Internal apps only</text>
        <text x="360" y="432" textAnchor="middle" fontSize="7" fill="#8fa3bf">No VPN needed</text>
        <text x="360" y="462" textAnchor="middle" fontSize="22" fill="rgba(251,188,4,0.15)">🔐</text>

        
        <line x1="434" y1="244" x2="454" y2="244" stroke="#445566" strokeWidth="1.5" strokeDasharray="3,2" markerEnd="url(#gcp-sec-arr2)"/>

        
        <rect x="454" y="30" width="148" height="460" rx="4" fill="url(#gcp-sec-layer3)" stroke="rgba(66,133,244,0.4)" strokeWidth="1.5"/>
        <text x="528" y="50" textAnchor="middle" fontSize="8" fill="#4285f4" fontWeight="700" letterSpacing="0.08em">LAYER 3</text>
        <text x="528" y="63" textAnchor="middle" fontSize="9" fill="#4285f4" fontWeight="700">VPC Service Controls</text>
        <text x="528" y="76" textAnchor="middle" fontSize="7.5" fill="#8fa3bf">Data exfil perimeter</text>

        <rect x="466" y="88" width="124" height="32" rx="2" fill="rgba(66,133,244,0.1)" stroke="rgba(66,133,244,0.3)" strokeWidth="1"/>
        <text x="528" y="102" textAnchor="middle" fontSize="7.5" fill="#4285f4" fontWeight="700">Security perimeter</text>
        <text x="528" y="114" textAnchor="middle" fontSize="7" fill="#8fa3bf">GCS · BQ · AR · SecMgr</text>

        <rect x="466" y="128" width="124" height="32" rx="2" fill="rgba(66,133,244,0.1)" stroke="rgba(66,133,244,0.3)" strokeWidth="1"/>
        <text x="528" y="142" textAnchor="middle" fontSize="7.5" fill="#4285f4" fontWeight="700">Access Levels</text>
        <text x="528" y="154" textAnchor="middle" fontSize="7" fill="#8fa3bf">IP range · device · identity</text>

        <rect x="466" y="168" width="124" height="32" rx="2" fill="rgba(66,133,244,0.1)" stroke="rgba(66,133,244,0.3)" strokeWidth="1"/>
        <text x="528" y="182" textAnchor="middle" fontSize="7.5" fill="#4285f4" fontWeight="700">VPC-SC Bridge</text>
        <text x="528" y="194" textAnchor="middle" fontSize="7" fill="#8fa3bf">DEV ↔ PROD perimeter</text>

        <rect x="466" y="208" width="124" height="32" rx="2" fill="rgba(66,133,244,0.1)" stroke="rgba(66,133,244,0.3)" strokeWidth="1"/>
        <text x="528" y="222" textAnchor="middle" fontSize="7.5" fill="#4285f4" fontWeight="700">Firewall rules</text>
        <text x="528" y="234" textAnchor="middle" fontSize="7" fill="#8fa3bf">Tag-based, deny default</text>

        <text x="528" y="420" textAnchor="middle" fontSize="7" fill="#4285f4">↳ Even if IAM bypassed</text>
        <text x="528" y="432" textAnchor="middle" fontSize="7" fill="#8fa3bf">data stays in perimeter</text>
        <text x="528" y="462" textAnchor="middle" fontSize="22" fill="rgba(66,133,244,0.15)">🔒</text>

        
        <line x1="602" y1="244" x2="622" y2="244" stroke="#445566" strokeWidth="1.5" strokeDasharray="3,2" markerEnd="url(#gcp-sec-arr2)"/>

        
        <rect x="622" y="30" width="148" height="460" rx="4" fill="url(#gcp-sec-layer4)" stroke="rgba(52,168,83,0.4)" strokeWidth="1.5"/>
        <text x="696" y="50" textAnchor="middle" fontSize="8" fill="#34a853" fontWeight="700" letterSpacing="0.08em">LAYER 4</text>
        <text x="696" y="63" textAnchor="middle" fontSize="9" fill="#34a853" fontWeight="700">IAM + Workload Identity</text>
        <text x="696" y="76" textAnchor="middle" fontSize="7.5" fill="#8fa3bf">Least privilege, no keys</text>

        <rect x="634" y="88" width="124" height="32" rx="2" fill="rgba(52,168,83,0.1)" stroke="rgba(52,168,83,0.3)" strokeWidth="1"/>
        <text x="696" y="102" textAnchor="middle" fontSize="7.5" fill="#34a853" fontWeight="700">Workload Identity Fed.</text>
        <text x="696" y="114" textAnchor="middle" fontSize="7" fill="#8fa3bf">K8s SA → GCP SA (no key)</text>

        <rect x="634" y="128" width="124" height="32" rx="2" fill="rgba(52,168,83,0.1)" stroke="rgba(52,168,83,0.3)" strokeWidth="1"/>
        <text x="696" y="142" textAnchor="middle" fontSize="7.5" fill="#34a853" fontWeight="700">IAM Conditions</text>
        <text x="696" y="154" textAnchor="middle" fontSize="7" fill="#8fa3bf">resource.name · time · IP</text>

        <rect x="634" y="168" width="124" height="32" rx="2" fill="rgba(52,168,83,0.1)" stroke="rgba(52,168,83,0.3)" strokeWidth="1"/>
        <text x="696" y="182" textAnchor="middle" fontSize="7.5" fill="#34a853" fontWeight="700">Org Policy: no SA keys</text>
        <text x="696" y="194" textAnchor="middle" fontSize="7" fill="#8fa3bf">Force Workload Identity</text>

        <rect x="634" y="208" width="124" height="32" rx="2" fill="rgba(52,168,83,0.1)" stroke="rgba(52,168,83,0.3)" strokeWidth="1"/>
        <text x="696" y="222" textAnchor="middle" fontSize="7.5" fill="#34a853" fontWeight="700">Service Account minimal</text>
        <text x="696" y="234" textAnchor="middle" fontSize="7" fill="#8fa3bf">1 SA per workload</text>

        <text x="696" y="420" textAnchor="middle" fontSize="7" fill="#34a853">↳ No long-lived creds</text>
        <text x="696" y="432" textAnchor="middle" fontSize="7" fill="#8fa3bf">OIDC tokens only</text>
        <text x="696" y="462" textAnchor="middle" fontSize="22" fill="rgba(52,168,83,0.15)">🗝</text>

        
        <line x1="770" y1="244" x2="790" y2="244" stroke="#445566" strokeWidth="1.5" strokeDasharray="3,2" markerEnd="url(#gcp-sec-arr2)"/>

        
        <rect x="790" y="30" width="158" height="460" rx="4" fill="url(#gcp-sec-layer5)" stroke="rgba(139,92,246,0.4)" strokeWidth="1.5"/>
        <text x="869" y="50" textAnchor="middle" fontSize="8" fill="#8b5cf6" fontWeight="700" letterSpacing="0.08em">LAYER 5</text>
        <text x="869" y="63" textAnchor="middle" fontSize="9" fill="#8b5cf6" fontWeight="700">Secrets + Encryption</text>
        <text x="869" y="76" textAnchor="middle" fontSize="7.5" fill="#8fa3bf">
          {`Data at rest & in transit`}
        </text>

        <rect x="802" y="88" width="134" height="32" rx="2" fill="rgba(139,92,246,0.1)" stroke="rgba(139,92,246,0.3)" strokeWidth="1"/>
        <text x="869" y="102" textAnchor="middle" fontSize="7.5" fill="#8b5cf6" fontWeight="700">Secret Manager</text>
        <text x="869" y="114" textAnchor="middle" fontSize="7" fill="#8fa3bf">Versioned · CMEK · audit</text>

        <rect x="802" y="128" width="134" height="32" rx="2" fill="rgba(139,92,246,0.1)" stroke="rgba(139,92,246,0.3)" strokeWidth="1"/>
        <text x="869" y="142" textAnchor="middle" fontSize="7.5" fill="#8b5cf6" fontWeight="700">Cloud KMS (CMEK)</text>
        <text x="869" y="154" textAnchor="middle" fontSize="7" fill="#8fa3bf">GCS · BQ · GKE etcd</text>

        <rect x="802" y="168" width="134" height="32" rx="2" fill="rgba(139,92,246,0.1)" stroke="rgba(139,92,246,0.3)" strokeWidth="1"/>
        <text x="869" y="182" textAnchor="middle" fontSize="7.5" fill="#8b5cf6" fontWeight="700">TLS everywhere</text>
        <text x="869" y="194" textAnchor="middle" fontSize="7" fill="#8fa3bf">mTLS in GKE mesh</text>

        <rect x="802" y="208" width="134" height="32" rx="2" fill="rgba(139,92,246,0.1)" stroke="rgba(139,92,246,0.3)" strokeWidth="1"/>
        <text x="869" y="222" textAnchor="middle" fontSize="7.5" fill="#8b5cf6" fontWeight="700">Binary Authorization</text>
        <text x="869" y="234" textAnchor="middle" fontSize="7" fill="#8fa3bf">Only signed images deploy</text>

        <text x="869" y="420" textAnchor="middle" fontSize="7" fill="#8b5cf6">↳ Workload</text>
        <text x="869" y="432" textAnchor="middle" fontSize="7" fill="#8fa3bf">(protected)</text>
        <text x="869" y="462" textAnchor="middle" fontSize="22" fill="rgba(139,92,246,0.15)">🔑</text>

        
        <text x="192" y="500" textAnchor="middle" fontSize="7" fill="#ea4335">Edge</text>
        <text x="360" y="500" textAnchor="middle" fontSize="7" fill="#fbbc04">Identity</text>
        <text x="528" y="500" textAnchor="middle" fontSize="7" fill="#4285f4">Network</text>
        <text x="696" y="500" textAnchor="middle" fontSize="7" fill="#34a853">Auth</text>
        <text x="869" y="500" textAnchor="middle" fontSize="7" fill="#8b5cf6">Data</text>
      
    </svg>
  );
}
