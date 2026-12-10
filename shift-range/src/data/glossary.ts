import type { GlossaryTerm } from './types'

export const glossary: GlossaryTerm[] = [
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
    id: 'cicd',
    term: 'CI/CD Pipeline',
    category: 'Delivery',
    definition:
      'Automated build, test, and deploy stages that turn commits into running software with consistent gates.',
    whyItMatters:
      'Pipelines are the enforcement point for security policy at scale—if a check is not in CI, it is optional.',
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
    id: 'policy-gate',
    term: 'Policy Gate',
    category: 'Governance',
    definition:
      'An automated pass/fail control that blocks promotion when risk exceeds an agreed threshold.',
    whyItMatters:
      'Without gates, security findings become suggestions. With them, policy becomes real.',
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
    id: 'remediation',
    term: 'Remediation Tradeoffs',
    category: 'Practice',
    definition:
      'Choosing how to fix risk under time, blast-radius, and business constraints—patch, mitigate, accept, or roll back.',
    whyItMatters:
      'Perfect security that ships never loses to pragmatic security that ships safely.',
  },
]

export function getTerm(id: string): GlossaryTerm | undefined {
  return glossary.find((t) => t.id === id)
}
