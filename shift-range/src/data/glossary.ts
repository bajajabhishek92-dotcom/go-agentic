import type { GlossaryTerm } from './types'

export const glossary: GlossaryTerm[] = [
  {
    id: 'application',
    term: 'Application (App)',
    category: 'Basics',
    definition:
      'A software program people use—like a website, mobile backend, or API. It is made of code that runs on a computer.',
    whyItMatters:
      'DevSecOps is about shipping apps safely. If “app” is fuzzy, every later term will feel abstract.',
  },
  {
    id: 'server',
    term: 'Server',
    category: 'Basics',
    definition:
      'A computer (physical or virtual) that runs your app and answers requests from users over the network.',
    whyItMatters:
      'Security often means “who can talk to this server” and “what is allowed to run on it.”',
  },
  {
    id: 'code-repo',
    term: 'Code Repository (Repo)',
    category: 'Basics',
    definition:
      'The shared folder of your project’s source code, usually in Git (GitHub, GitLab, etc.), with history of every change.',
    whyItMatters:
      'Almost every DevSecOps check starts when someone changes code in the repo.',
  },
  {
    id: 'commit-pr',
    term: 'Commit / Pull Request',
    category: 'Basics',
    definition:
      'A commit is a saved change. A pull request (PR) asks teammates to review your commits before they join the main branch.',
    whyItMatters:
      'Security reviews and automated scans usually run on PRs—before bad code is shared widely.',
  },
  {
    id: 'deploy',
    term: 'Deploy',
    category: 'Basics',
    definition:
      'Taking a built version of your app and putting it onto servers (or cloud services) where real users can reach it.',
    whyItMatters:
      'Deploy is the moment risk becomes real for customers—gates exist to slow down unsafe deploys.',
  },
  {
    id: 'container',
    term: 'Container',
    category: 'Basics',
    definition:
      'A lightweight, packaged way to run an app with its files and settings bundled together—like a shipping container for software. It shares the host’s OS kernel but keeps the app isolated from other apps.',
    whyItMatters:
      'Most modern cloud apps ship as containers. You cannot secure “image scanning” until this idea is clear.',
  },
  {
    id: 'container-image',
    term: 'Container Image',
    category: 'Basics',
    definition:
      'The template/blueprint for a container—the frozen package of app + libraries. You build an image once, then run many containers from it.',
    whyItMatters:
      'Security scanners check the image for known bad software before you run it.',
  },
  {
    id: 'dockerfile',
    term: 'Dockerfile',
    category: 'Basics',
    definition:
      'A short recipe file that says how to build a container image (base OS, copy code, install packages, start command).',
    whyItMatters:
      'Unsafe Dockerfiles (running as root, old base images) create insecure containers.',
  },
  {
    id: 'virtual-machine',
    term: 'Virtual Machine (VM)',
    category: 'Basics',
    definition:
      'A full pretend computer running on real hardware, with its own operating system. Heavier than a container.',
    whyItMatters:
      'Containers are not VMs: containers package an app; VMs package a whole OS. People mix them up constantly.',
  },
  {
    id: 'cloud',
    term: 'Cloud',
    category: 'Basics',
    definition:
      'Renting computers, storage, and networks from a provider (like Amazon Web Services) instead of buying your own data center.',
    whyItMatters:
      'Cloud makes shipping fast—and makes misconfiguration (public storage, open firewalls) equally fast.',
  },
  {
    id: 'aws-account-basics',
    term: 'AWS Account',
    category: 'Basics',
    definition:
      'Your billed “workspace” in Amazon Web Services. Resources you create (servers, storage, roles) live inside an account.',
    whyItMatters:
      'Permissions and bills are scoped to accounts. Most AWS security starts with “who can do what in this account?”',
  },
  {
    id: 'region-az',
    term: 'Region / Availability Zone',
    category: 'Basics',
    definition:
      'A Region is a geographic AWS area (e.g., Singapore). Availability Zones are separate data centers inside a Region.',
    whyItMatters:
      'You choose where data lives and how resilient an app is to one data center failing.',
  },
  {
    id: 'ec2-basics',
    term: 'EC2 (Elastic Compute Cloud)',
    category: 'Basics',
    definition:
      'Rent a virtual computer in AWS (a VM). You choose size, operating system, and usually keep it running while your app needs it.',
    whyItMatters:
      'EC2 is the classic “server in the cloud.” If you leave its doors (security groups) open, attackers will knock.',
  },
  {
    id: 'lambda-basics',
    term: 'Lambda',
    category: 'Basics',
    definition:
      'Run a small piece of code when something happens (an upload, an API call, a schedule)—without managing a full always-on server yourself.',
    whyItMatters:
      'Serverless is still software with permissions and vulnerabilities; you secure the function’s role and its dependencies.',
  },
  {
    id: 's3-basics',
    term: 'S3 (bucket storage) — simple view',
    category: 'Basics',
    definition:
      'Online file storage organized in “buckets.” Good for backups, images, logs, and static website files.',
    whyItMatters:
      'A public bucket is like a shared folder open to the internet—one of the most common beginner mistakes.',
  },
  {
    id: 'rds-basics',
    term: 'RDS (managed database)',
    category: 'Basics',
    definition:
      'A managed database service (MySQL, Postgres, etc.) where AWS handles a lot of the database server operations for you.',
    whyItMatters:
      'Databases hold the crown jewels—access rules and encryption matter even when AWS manages patches.',
  },
  {
    id: 'ecs-basics',
    term: 'ECS / Fargate',
    category: 'Basics',
    definition:
      'AWS services that run containers for you. ECS orchestrates containers; Fargate is a mode where you do not manage the underlying servers.',
    whyItMatters:
      'Once you know containers, ECS/Fargate is a common place those containers run in AWS.',
  },
  {
    id: 'api-gateway-basics',
    term: 'API Gateway',
    category: 'Basics',
    definition:
      'A front door for APIs: it receives HTTPS requests from the internet and forwards them to Lambda, containers, or other backends.',
    whyItMatters:
      'It is a common place to attach auth, throttling, and WAF—bad config here exposes your backend.',
  },
  {
    id: 'cloudwatch-basics',
    term: 'CloudWatch',
    category: 'Basics',
    definition:
      'AWS logging and monitoring: metrics, logs, and alarms so you can see if something is broken or weird.',
    whyItMatters:
      'You cannot secure or operate what you cannot see. Logs also must not print secrets.',
  },
  {
    id: 'elb-basics',
    term: 'Load Balancer (ALB/ELB) — simple view',
    category: 'Basics',
    definition:
      'A traffic director that spreads user requests across multiple servers or containers so one machine is not overwhelmed.',
    whyItMatters:
      'It often terminates HTTPS and sits with security groups—misconfig can expose the wrong ports.',
  },
  {
    id: 'vulnerability-basics',
    term: 'Vulnerability',
    category: 'Basics',
    definition:
      'A weakness in software or configuration that an attacker could abuse—like an unlocked window.',
    whyItMatters:
      'DevSecOps is largely “find weaknesses early, fix or block them before customers are exposed.”',
  },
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
  {
    id: 'aws-shared-responsibility',
    term: 'AWS Shared Responsibility Model',
    category: 'AWS',
    definition:
      'AWS secures the cloud (hardware, regions, hypervisor); you secure what you put in the cloud (data, identity, apps, configs).',
    whyItMatters:
      'Misunderstanding the split is why teams assume “AWS is secure” while leaving public buckets and open IAM open.',
  },
  {
    id: 'aws-iam',
    term: 'IAM (Identity and Access Management)',
    category: 'AWS',
    definition:
      'AWS service for users, roles, groups, and policies that control who can call which APIs on which resources.',
    whyItMatters:
      'Almost every cloud breach path eventually abuses an over-privileged identity.',
  },
  {
    id: 'aws-iam-role',
    term: 'IAM Role / AssumeRole',
    category: 'AWS',
    definition:
      'An identity workloads or people temporarily assume (often via STS) instead of embedding long-lived access keys.',
    whyItMatters:
      'Roles + short-lived credentials beat static keys in CI, EC2, and Lambda.',
  },
  {
    id: 'aws-sts',
    term: 'STS (Security Token Service)',
    category: 'AWS',
    definition:
      'Issues temporary security credentials for assumed roles and federated identities.',
    whyItMatters:
      'STS is the mechanism behind OIDC-to-AWS federation from GitHub Actions and similar CI.',
  },
  {
    id: 'aws-scp',
    term: 'SCP (Service Control Policy)',
    category: 'AWS',
    definition:
      'Organization-level guardrails that limit what accounts in AWS Organizations can do, even for account admins.',
    whyItMatters:
      'SCPs enforce baseline “cannot create public S3 / cannot leave us-east-1” style policy at scale.',
  },
  {
    id: 'aws-s3',
    term: 'Amazon S3',
    category: 'AWS',
    definition:
      'Object storage. Security hinges on bucket policies, Block Public Access, encryption, and least-privilege principals.',
    whyItMatters:
      'Public or mis-shared buckets remain a top cloud data-exposure pattern.',
  },
  {
    id: 'aws-kms',
    term: 'AWS KMS',
    category: 'AWS',
    definition:
      'Managed encryption key service used to protect data at rest across S3, EBS, RDS, Secrets Manager, and more.',
    whyItMatters:
      'Encryption without key policy hygiene still allows the wrong principal to decrypt.',
  },
  {
    id: 'aws-secrets-manager',
    term: 'AWS Secrets Manager',
    category: 'AWS',
    definition:
      'Stores and rotates secrets (DB passwords, API keys) with IAM-controlled retrieval—not plaintext in env files.',
    whyItMatters:
      'Central rotation and audit beat copied `.env` secrets across laptops and pipelines.',
  },
  {
    id: 'aws-ssm-parameter',
    term: 'SSM Parameter Store',
    category: 'AWS',
    definition:
      'Stores configuration and optional SecureString parameters; often paired with KMS for sensitive values.',
    whyItMatters:
      'A lightweight alternative/complement to Secrets Manager for config and some secrets.',
  },
  {
    id: 'aws-vpc',
    term: 'VPC / Subnets / NACLs',
    category: 'AWS',
    definition:
      'Virtual network isolation: subnets, route tables, and network ACLs that define where traffic can flow.',
    whyItMatters:
      'Flat “everything private is trusted” VPCs collapse under lateral movement.',
  },
  {
    id: 'aws-security-group',
    term: 'Security Group',
    category: 'AWS',
    definition:
      'Stateful virtual firewall rules attached to ENIs/instances/load balancers controlling allowed traffic.',
    whyItMatters:
      '0.0.0.0/0 to SSH/RDP/DB ports is a classic IaC and console misconfig.',
  },
  {
    id: 'aws-cloudtrail',
    term: 'AWS CloudTrail',
    category: 'AWS',
    definition:
      'Records AWS API activity for audit, forensics, and detection pipelines.',
    whyItMatters:
      'Without Trail (and log integrity), you cannot reconstruct who changed IAM or opened a bucket.',
  },
  {
    id: 'aws-guardduty',
    term: 'Amazon GuardDuty',
    category: 'AWS',
    definition:
      'Threat detection service that analyzes CloudTrail, VPC Flow Logs, and DNS for suspicious activity.',
    whyItMatters:
      'Catches credential theft, crypto-mining, and unusual API patterns after prevention fails.',
  },
  {
    id: 'aws-security-hub',
    term: 'AWS Security Hub',
    category: 'AWS',
    definition:
      'Aggregates findings from GuardDuty, Inspector, Macie, Config, and partners into a prioritized view.',
    whyItMatters:
      'One queue beats ten vendor consoles when you are triaging cloud risk.',
  },
  {
    id: 'aws-config',
    term: 'AWS Config',
    category: 'AWS',
    definition:
      'Records resource configuration history and evaluates compliance rules (e.g., encryption required).',
    whyItMatters:
      'Turns “was this bucket ever public?” into an answerable question.',
  },
  {
    id: 'aws-inspector',
    term: 'Amazon Inspector',
    category: 'AWS',
    definition:
      'Vulnerability scanning for EC2, container images (ECR), and Lambda functions.',
    whyItMatters:
      'Cloud-native counterpart to image/host CVE scanning in a DevSecOps pipeline.',
  },
  {
    id: 'aws-macie',
    term: 'Amazon Macie',
    category: 'AWS',
    definition:
      'Discovers and reports sensitive data (PII, credentials) in S3 using ML and pattern matching.',
    whyItMatters:
      'Helps find secrets and regulated data sitting in the wrong buckets.',
  },
  {
    id: 'aws-waf',
    term: 'AWS WAF',
    category: 'AWS',
    definition:
      'Web application firewall for CloudFront/ALB/API Gateway that filters common web exploits and bots.',
    whyItMatters:
      'Useful compensating control—but not a substitute for fixing broken authz in code.',
  },
  {
    id: 'aws-ecr',
    term: 'Amazon ECR',
    category: 'AWS',
    definition:
      'Managed container registry with image scanning, IAM auth, and lifecycle policies.',
    whyItMatters:
      'Where CI pushes images—scan and sign here before EKS/ECS pulls.',
  },
  {
    id: 'aws-eks',
    term: 'Amazon EKS',
    category: 'AWS',
    definition:
      'Managed Kubernetes. Security spans IAM/IRSA, pod security, network policies, and admission controls.',
    whyItMatters:
      'Cluster misconfig (privileged pods, wild IRSA) turns one workload into account-wide access.',
  },
  {
    id: 'aws-irsa',
    term: 'IRSA (IAM Roles for Service Accounts)',
    category: 'AWS',
    definition:
      'Lets Kubernetes pods assume IAM roles via service-account OIDC—no node instance-role overreach.',
    whyItMatters:
      'Stops every pod on a node from inheriting the same powerful instance profile.',
  },
  {
    id: 'aws-lambda',
    term: 'AWS Lambda',
    category: 'AWS',
    definition:
      'Serverless functions with execution roles, VPC options, and package/image supply-chain concerns.',
    whyItMatters:
      'Over-privileged execution roles and vulnerable dependencies are common Lambda risks.',
  },
  {
    id: 'aws-cloudformation',
    term: 'CloudFormation / CDK',
    category: 'AWS',
    definition:
      'AWS-native IaC (templates or CDK apps) that define infrastructure as reviewable code.',
    whyItMatters:
      'Same IaC security rules apply: scan for public exposure, wild IAM, and missing encryption.',
  },
  {
    id: 'aws-access-analyzer',
    term: 'IAM Access Analyzer',
    category: 'AWS',
    definition:
      'Detects resources shared outside your account/org and helps refine unused permissions.',
    whyItMatters:
      'Surfaces accidental cross-account shares before attackers do.',
  },
  {
    id: 'aws-cognito',
    term: 'Amazon Cognito',
    category: 'AWS',
    definition:
      'User pools and identity pools for app authentication and authorization federation.',
    whyItMatters:
      'Misconfigured app clients and callback URLs create account-takeover paths.',
  },
  {
    id: 'aws-alb',
    term: 'ALB / ELB',
    category: 'AWS',
    definition:
      'Load balancers that terminate TLS and route traffic; often sit with WAF and security groups.',
    whyItMatters:
      'TLS policy, listener rules, and SG attachment mistakes expose services unintentionally.',
  },
  {
    id: 'aws-mfa',
    term: 'MFA (Multi-Factor Authentication)',
    category: 'AWS',
    definition:
      'Extra authentication factor for IAM users and human console access; enforce via policy.',
    whyItMatters:
      'Stolen passwords alone should not equal root-equivalent cloud control.',
  },
]

export const glossaryCategories = [
  ...new Set(glossary.map((t) => t.category)),
].sort()

export function getTerm(id: string): GlossaryTerm | undefined {
  return glossary.find((t) => t.id === id)
}
