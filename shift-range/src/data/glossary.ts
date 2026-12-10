import type { GlossaryTerm } from './types'

export const glossary: GlossaryTerm[] = [
  {
    id: 'devsecops',
    term: 'DevSecOps',
    category: 'Culture',
    definition:
      'Integrating security into every phase of software delivery so builders, operators, and defenders share ownership of risk—not a late handoff to a separate security team.',
    whyItMatters:
      'Security bolted on at the end creates bottlenecks, blind spots, and Friday-night incidents.',
  },
  {
    id: 'shift-left',
    term: 'Shift Left',
    category: 'Culture',
    definition:
      'Moving security and quality checks earlier in the development lifecycle—into design, coding, and CI—so defects are cheaper and faster to fix.',
    whyItMatters:
      'A vuln found in production can cost orders of magnitude more than one caught in a pull request.',
  },
  {
    id: 'shift-right',
    term: 'Shift Right',
    category: 'Culture',
    definition:
      'Extending security into production with runtime detection, chaos testing, canaries, and continuous verification after release.',
    whyItMatters:
      'Not every risk is knowable pre-deploy; shift-right closes the residual gap.',
  },
  {
    id: 'cicd',
    term: 'CI/CD Pipeline',
    category: 'Delivery',
    definition:
      'Automated build, test, and deploy stages that turn commits into running software with consistent gates.',
    whyItMatters:
      'Pipelines are the enforcement point for security policy at scale—if a check is not in CI, it is optional.',
  },
  {
    id: 'continuous-integration',
    term: 'Continuous Integration (CI)',
    category: 'Delivery',
    definition:
      'Frequently merging developer changes into a shared branch and verifying them with automated builds and tests.',
    whyItMatters:
      'Small, verified merges reduce integration risk and make security feedback timely.',
  },
  {
    id: 'continuous-delivery',
    term: 'Continuous Delivery / Deployment',
    category: 'Delivery',
    definition:
      'Keeping software always releasable (delivery) or automatically releasing every good build (deployment).',
    whyItMatters:
      'Safe speed depends on automated quality and security gates—not heroics.',
  },
  {
    id: 'artifact',
    term: 'Build Artifact',
    category: 'Delivery',
    definition:
      'The immutable output of a build—binary, container image, package—that should be promoted unchanged through environments.',
    whyItMatters:
      'Promoting the same artifact prevents “it worked in staging” rebuild drift.',
  },
  {
    id: 'secrets',
    term: 'Secrets Management',
    category: 'Identity',
    definition:
      'Storing and injecting credentials (API keys, tokens, passwords) via vaults or short-lived identity—not source control or chat logs.',
    whyItMatters:
      'Leaked secrets are one of the fastest paths to account takeover and cloud breach.',
  },
  {
    id: 'oidc',
    term: 'OIDC / Workload Identity',
    category: 'Identity',
    definition:
      'Federated short-lived credentials so CI or workloads assume cloud roles without long-lived access keys.',
    whyItMatters:
      'Removes standing secrets from repos and runner configs—the #1 cloud key leak pattern.',
  },
  {
    id: 'least-privilege',
    term: 'Least Privilege',
    category: 'Identity',
    definition:
      'Granting only the permissions required for a task, for the shortest useful time.',
    whyItMatters:
      'Limits blast radius when an identity, token, or workload is compromised.',
  },
  {
    id: 'sca',
    term: 'SCA (Software Composition Analysis)',
    category: 'Testing',
    definition:
      'Scans dependencies for known vulnerabilities, license risk, and outdated packages.',
    whyItMatters:
      'Most modern apps are mostly third-party code; SCA is how you see that attack surface.',
  },
  {
    id: 'sast',
    term: 'SAST (Static Application Security Testing)',
    category: 'Testing',
    definition:
      'Analyzes source or bytecode for insecure patterns without running the app.',
    whyItMatters:
      'Catches injection, auth flaws, and crypto mistakes early—but needs triage for false positives.',
  },
  {
    id: 'dast',
    term: 'DAST (Dynamic Application Security Testing)',
    category: 'Testing',
    definition:
      'Probes a running application like an attacker, finding issues that only appear at runtime.',
    whyItMatters:
      'Complements SAST for misconfigurations, auth gaps, and environment-specific bugs.',
  },
  {
    id: 'iast',
    term: 'IAST',
    category: 'Testing',
    definition:
      'Instrumentation that observes an app during tests to spot vulnerabilities with runtime context.',
    whyItMatters:
      'Can reduce false positives versus pure SAST by seeing real data flows.',
  },
  {
    id: 'container-scan',
    term: 'Container / Image Scanning',
    category: 'Supply Chain',
    definition:
      'Inspects container images for OS package CVEs, malware signatures, and risky layers before deploy.',
    whyItMatters:
      'A clean app on a dirty base image still ships known exploits into production.',
  },
  {
    id: 'iac',
    term: 'IaC Security',
    category: 'Cloud',
    definition:
      'Static analysis of Terraform, CloudFormation, Kubernetes manifests, and similar for misconfigurations.',
    whyItMatters:
      'Public buckets, open security groups, and privileged pods often start as a one-line IaC mistake.',
  },
  {
    id: 'supply-chain',
    term: 'Software Supply Chain',
    category: 'Supply Chain',
    definition:
      'Everything that contributes to your build: dependencies, registries, CI runners, signing, and provenance.',
    whyItMatters:
      'Attackers poison packages and pipelines because one compromise fans out to many victims.',
  },
  {
    id: 'sbom',
    term: 'SBOM',
    category: 'Supply Chain',
    definition:
      'A Software Bill of Materials—an inventory of components, versions, and often licenses in an artifact.',
    whyItMatters:
      'When the next CVE drops, you need to know whether you ship the affected package.',
  },
  {
    id: 'slsa',
    term: 'SLSA / Provenance',
    category: 'Supply Chain',
    definition:
      'A framework and attestations that describe how an artifact was built and whether the build is trustworthy.',
    whyItMatters:
      'Lets you verify “this image came from our pipeline,” not an attacker’s laptop.',
  },
  {
    id: 'policy-gate',
    term: 'Policy Gate',
    category: 'Governance',
    definition:
      'An automated pass/fail control that blocks promotion when risk exceeds an agreed threshold.',
    whyItMatters:
      'Without gates, security findings become suggestions. With them, policy becomes real.',
  },
  {
    id: 'admission-control',
    term: 'Admission Control',
    category: 'Governance',
    definition:
      'A cluster or platform check that allows or denies resource creation (e.g., privileged pods) at apply time.',
    whyItMatters:
      'Stops dangerous Kubernetes configs even if CI was bypassed.',
  },
  {
    id: 'runtime',
    term: 'Runtime Detection',
    category: 'Operations',
    definition:
      'Observing live systems for anomalous process, network, or identity behavior after deploy.',
    whyItMatters:
      'Not every risk is preventable; detection and response close the remaining gap.',
  },
  {
    id: 'observability',
    term: 'Observability',
    category: 'Operations',
    definition:
      'Using logs, metrics, and traces to understand system behavior and investigate incidents.',
    whyItMatters:
      'You cannot respond to what you cannot see—security and reliability share the same telemetry.',
  },
  {
    id: 'remediation',
    term: 'Remediation Tradeoffs',
    category: 'Practice',
    definition:
      'Choosing how to fix risk under time, blast-radius, and business constraints—patch, mitigate, accept, or roll back.',
    whyItMatters:
      'Perfect security that ships never loses to pragmatic security that ships safely.',
  },
  {
    id: 'cve',
    term: 'CVE',
    category: 'Risk',
    definition:
      'Common Vulnerabilities and Exposures—a public ID for a known security flaw.',
    whyItMatters:
      'CVEs are the shared language scanners, vendors, and responders use to track fixes.',
  },
  {
    id: 'cvss',
    term: 'CVSS',
    category: 'Risk',
    definition:
      'A scoring system that rates vulnerability severity; useful as a signal, not a complete risk model.',
    whyItMatters:
      'Severity without reachability or exploitability leads to noisy, ignored queues.',
  },
  {
    id: 'threat-model',
    term: 'Threat Modeling',
    category: 'Design',
    definition:
      'A structured way to identify assets, attackers, abuse paths, and controls before or during design.',
    whyItMatters:
      'Finds whole classes of bugs that scanners will never invent for you.',
  },
  {
    id: 'owasp',
    term: 'OWASP Top 10',
    category: 'Design',
    definition:
      'A widely used awareness list of critical web application risks (e.g., injection, broken access control).',
    whyItMatters:
      'Gives teams a shared checklist of failure modes that still dominate real breaches.',
  },
  {
    id: 'idor',
    term: 'Broken Access Control / IDOR',
    category: 'Design',
    definition:
      'When users can act outside their permissions—often by changing an object ID in a request.',
    whyItMatters:
      'Server-side authorization bugs are consistently among the most exploited web flaws.',
  },
  {
    id: 'zero-trust',
    term: 'Zero Trust',
    category: 'Architecture',
    definition:
      'Assume no implicit trust from network location; continuously verify identity, device, and context.',
    whyItMatters:
      'Flat “inside the VPN = trusted” models fail when attackers get one foothold.',
  },
  {
    id: 'defense-in-depth',
    term: 'Defense in Depth',
    category: 'Architecture',
    definition:
      'Layering preventive, detective, and responsive controls so one failure does not equal total compromise.',
    whyItMatters:
      'DevSecOps pipelines + runtime detection is defense in depth for software delivery.',
  },
  {
    id: 'canary',
    term: 'Canary / Blue-Green',
    category: 'Delivery',
    definition:
      'Release patterns that expose a new version to a small slice (canary) or swap environments (blue-green) to limit blast radius.',
    whyItMatters:
      'Lets you catch security and reliability regressions before full traffic hits them.',
  },
  {
    id: 'lockfile',
    term: 'Lockfile',
    category: 'Supply Chain',
    definition:
      'A file that pins exact dependency versions (and often hashes) for reproducible installs.',
    whyItMatters:
      'Floating ranges invite surprise malicious publishes into overnight builds.',
  },
  {
    id: 'false-positive',
    term: 'False Positive',
    category: 'Practice',
    definition:
      'A scanner finding that does not represent a real exploitable issue in context.',
    whyItMatters:
      'Unmanaged noise destroys trust; evidenced suppressions keep gates credible.',
  },
  {
    id: 'risk-acceptance',
    term: 'Risk Acceptance',
    category: 'Governance',
    definition:
      'A documented decision to proceed with known risk, usually time-boxed with an owner and compensating controls.',
    whyItMatters:
      'Silent “we’ll fix later” is not acceptance—it is unmanaged debt.',
  },
]

export const glossaryCategories = [
  ...new Set(glossary.map((t) => t.category)),
].sort()

export function getTerm(id: string): GlossaryTerm | undefined {
  return glossary.find((t) => t.id === id)
}
