export interface ExplainerBlock {
  heading: string
  body: string[]
  bullets?: string[]
  steps?: string[]
  example?: { title: string; code: string }
  checklist?: string[]
  callout?: string
}

export interface ExplainerChapter {
  id: string
  order: number
  title: string
  subtitle: string
  minutes: string
  tags: string[]
  relatedDrillIds?: string[]
  relatedTermIds?: string[]
  blocks: ExplainerBlock[]
}

export const explainers: ExplainerChapter[] = [
  {
    id: 'software-basics',
    order: 1,
    title: 'Software basics',
    subtitle:
      'App, repo, server, and deploy—with the exact workflow you will use on a real team.',
    minutes: '12 min',
    tags: ['Basics'],
    relatedDrillIds: ['what-is-app-and-deploy'],
    relatedTermIds: ['application', 'code-repo', 'commit-pr', 'server', 'deploy'],
    blocks: [
      {
        heading: 'What is an application?',
        body: [
          'An application (app) is software people use: a website, a mobile backend, or an API other programs call. It is made of code—instructions a computer follows.',
          'In practice you will hear “service,” “API,” and “frontend.” A service is often one deployable backend. An API is how programs talk (usually HTTPS + JSON). A frontend is what humans see in a browser.',
        ],
        bullets: [
          'Frontend = UI in the browser or mobile app',
          'Backend/API = logic + data access on servers',
          'Many products are several services working together',
        ],
      },
      {
        heading: 'Set up a repo the way teams do',
        body: [
          'Code lives in a Git repository. Use GitHub/GitLab/Bitbucket so history, reviews, and automation share one place.',
        ],
        steps: [
          'Create an empty repo (do not force-push secrets later).',
          'Clone it locally: git clone <url> && cd <project>',
          'Add a README.md describing what the app does and how to run it.',
          'Add a .gitignore for node_modules/, .env, dist/, *.pem, IDE folders.',
          'Make a first commit on main: git add . && git commit -m "Initial commit" && git push',
        ],
        example: {
          title: 'Minimal .gitignore starters (Node example)',
          code: `node_modules/
dist/
.env
.env.*
!.env.example
*.pem
.DS_Store
coverage/`,
        },
      },
      {
        heading: 'Branch → commit → pull request',
        body: [
          'Never develop only on main if others share the repo. Use a branch, open a pull request (PR), get review, then merge.',
        ],
        steps: [
          'git checkout -b feature/add-health-endpoint',
          'Edit files, then git status / git diff to review your own change.',
          'git add <files> && git commit -m "Add health endpoint"',
          'git push -u origin feature/add-health-endpoint',
          'Open a PR: describe what changed, how to test, and any risk.',
          'Address review comments with new commits; merge when checks pass.',
        ],
        callout:
          'Security scans and policy gates usually run on the PR—before unsafe code lands on main.',
      },
      {
        heading: 'Local run → deploy',
        body: [
          'A server is where the app runs and answers network requests. Locally that might be npm run dev on your laptop. In production it is a cloud service (EC2, container, Lambda).',
          'Deploy means promoting a built version to an environment users (or other services) can reach: development → staging → production.',
        ],
        checklist: [
          'I can clone the repo and run the app locally from the README.',
          'I can create a branch, commit, push, and open a PR.',
          'I know which environment is production (real users / real data).',
          'I never commit .env files or private keys.',
        ],
      },
    ],
  },
  {
    id: 'containers',
    order: 2,
    title: 'Containers',
    subtitle: 'Build, run, and harden a container image you could actually ship.',
    minutes: '15 min',
    tags: ['Basics', 'Containers'],
    relatedDrillIds: ['what-is-a-container'],
    relatedTermIds: ['container', 'container-image', 'dockerfile', 'virtual-machine'],
    blocks: [
      {
        heading: 'Mental model you can use',
        body: [
          'Image = blueprint/package. Container = running instance. Dockerfile = recipe that builds the image.',
          'A VM is a full guest OS. A container shares the host kernel and packages the app more lightly—faster to start, smaller, but still needs security care.',
        ],
      },
      {
        heading: 'Implement: Dockerfile for a simple Node API',
        body: [
          'Start from a pinned base image (not :latest). Run as non-root. Copy only what you need. Prefer multi-stage builds so build tools stay out of the final image.',
        ],
        example: {
          title: 'Dockerfile (multi-stage, non-root)',
          code: `FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup -S app && adduser -S app -G app
COPY --from=build /app/package*.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
USER app
EXPOSE 3000
CMD ["node", "dist/index.js"]`,
        },
      },
      {
        heading: 'Build, run, and inspect locally',
        body: ['Install Docker Desktop or a compatible engine, then:'],
        steps: [
          'docker build -t myapi:0.1.0 .',
          'docker run --rm -p 3000:3000 myapi:0.1.0',
          'Open http://localhost:3000 and confirm the app responds.',
          'docker image ls  (see your image)',
          'docker scout quickview myapi:0.1.0  OR use Trivy: trivy image myapi:0.1.0',
        ],
        example: {
          title: '.dockerignore (keep secrets and junk out of the image)',
          code: `node_modules
.git
.env
.env.*
Dockerfile*
README.md
coverage
dist
*.pem`,
        },
      },
      {
        heading: 'Hardening checklist before you push to a registry',
        body: [
          'Pushing to Amazon ECR (or any registry) publishes the package your cluster will pull. Treat the image like production software.',
        ],
        checklist: [
          'Base image tag is pinned (digest even better).',
          'Process runs as non-root (USER in Dockerfile).',
          'No secrets baked into layers (.env, keys, npm tokens).',
          'Image scan shows no unfixed critical/high you can remediate now.',
          'Healthcheck or readiness endpoint exists for orchestrators.',
          'Same image digest will be promoted staging → prod (no rebuild-for-prod).',
        ],
        callout:
          'If you only remember one rule: never put secrets in the image; inject them at runtime from a vault/role.',
      },
    ],
  },
  {
    id: 'pipelines',
    order: 3,
    title: 'Pipelines (CI/CD)',
    subtitle: 'A working GitHub Actions pipeline with build, test, scan, and gated deploy.',
    minutes: '16 min',
    tags: ['Basics', 'CI/CD'],
    relatedDrillIds: ['what-is-a-pipeline', 'how-pipeline-flows'],
    relatedTermIds: [
      'cicd',
      'continuous-integration',
      'continuous-delivery',
      'artifact',
      'policy-gate',
    ],
    blocks: [
      {
        heading: 'Design the stages before writing YAML',
        body: [
          'Write the policy in one sentence: “On every PR we lint, test, and scan; on main we build an immutable artifact; prod deploy requires green checks.”',
        ],
        bullets: [
          'PR: fast feedback (lint, unit tests, SAST/secrets, SCA)',
          'Main/release: build image/artifact, scan image, push to registry',
          'Deploy: only the scanned digest; staging then production',
        ],
      },
      {
        heading: 'Implement: GitHub Actions starter',
        body: [
          'Create .github/workflows/ci.yml. Start simple, then add scanners. Keep secrets in GitHub Actions secrets or OIDC—not in the YAML file.',
        ],
        example: {
          title: '.github/workflows/ci.yml',
          code: `name: ci
on:
  pull_request:
  push:
    branches: [main]
jobs:
  build-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '22'
          cache: npm
      - run: npm ci
      - run: npm test
      - run: npm run build
  # Next: add secret scan, SCA, SAST, then docker build+scan on main`,
        },
      },
      {
        heading: 'Add security steps you can turn on this week',
        body: ['Add one control at a time so the team trusts the pipeline.'],
        steps: [
          'Secret scanning: enable GitHub secret scanning + push protection; add gitleaks or trufflehog in CI.',
          'SCA: npm audit --omit=dev (or better, osv-scanner / Snyk) and fail on critical with fixes available.',
          'SAST: Semgrep or CodeQL on PRs; start in warn mode for 1–2 weeks, then enforce high findings.',
          'Container: on main, docker build, trivy image --exit-code 1 --severity CRITICAL,HIGH, push digest to ECR.',
          'Deploy job: needs: [build-test], environment: production with required reviewers.',
        ],
      },
      {
        heading: 'Immutable artifact rule',
        body: [
          'Build the image once, record its digest (sha256:…), deploy that same digest to staging and production. Do not rebuild “with prod flags” later—that creates a different artifact than you tested.',
        ],
        checklist: [
          'PRs cannot merge if required checks are red.',
          'main builds a versioned artifact/image.',
          'Prod deploy references a digest, not :latest.',
          'There is an owner for broken CI (Slack channel / on-call).',
          'Exceptions to failed gates are ticketed with expiry.',
        ],
        callout:
          'A pipeline without required status checks is documentation, not enforcement—turn on branch protection.',
      },
    ],
  },
  {
    id: 'devsecops',
    order: 4,
    title: 'What DevSecOps means',
    subtitle: 'Turn the slogan into a weekly operating model your team can run.',
    minutes: '12 min',
    tags: ['Basics', 'Culture'],
    relatedDrillIds: ['what-is-devsecops-simple'],
    relatedTermIds: ['devsecops', 'shift-left', 'shift-right', 'defense-in-depth'],
    blocks: [
      {
        heading: 'Definition you can operationalize',
        body: [
          'DevSecOps means security controls and ownership are embedded in how you design, build, ship, and run software—not a separate delayed approval queue.',
          'Practically: every service has a security checklist in its Definition of Done; pipelines enforce minimum bars; production has detection and a response path.',
        ],
      },
      {
        heading: 'Implement a Definition of Done (security slice)',
        body: ['Add this to your team wiki / PR template and enforce what you can in CI.'],
        checklist: [
          'No secrets in git; .env.example only.',
          'Dependencies updated or risk accepted with ticket + date.',
          'SAST/SCA clean for agreed severities (or exception filed).',
          'Container/image scan clean for agreed severities.',
          'Authz checks for new endpoints documented/tested.',
          'Logging does not print tokens/passwords.',
          'Runbook link for how to roll back this change.',
        ],
      },
      {
        heading: 'RACI for security work (keep it small)',
        body: [
          'Responsible: the service team ships fixes. Accountable: engineering manager for that service. Consulted: security champion / AppSec. Informed: on-call and platform.',
        ],
        steps: [
          'Name a security champion per squad (not a full-time job at first).',
          'Meet 30 minutes biweekly: top vulns, gate failures, upcoming launches.',
          'Track vulns in the same backlog as features (priority, not a shadow spreadsheet).',
          'Publish a one-page threat model for each internet-facing service.',
        ],
        callout:
          'If security tickets have no sprint capacity, you do not have DevSecOps—you have a museum of findings.',
      },
      {
        heading: 'Shift left + shift right as a weekly loop',
        body: [
          'Monday–PR time: prevent (lint, tests, scans). Friday: detect/respond review (alerts, patches, access reviews). Measure mean time to remediate critical issues—not vanity scan counts.',
        ],
      },
    ],
  },
  {
    id: 'cloud-aws',
    order: 5,
    title: 'Cloud & AWS basics',
    subtitle: 'Stand up a safe-enough AWS starting layout you can actually use.',
    minutes: '14 min',
    tags: ['Basics', 'AWS'],
    relatedDrillIds: ['what-is-aws-basics'],
    relatedTermIds: [
      'cloud',
      'aws-account-basics',
      'region-az',
      'aws-shared-responsibility',
      'aws-mfa',
    ],
    blocks: [
      {
        heading: 'Shared responsibility → concrete tasks',
        body: [
          'AWS: physical data centers, hypervisor, managed service baselines. You: IAM, network exposure, encryption settings, application vulns, logging retention, incident response.',
        ],
        bullets: [
          'You turn on CloudTrail and guard it from deletion.',
          'You decide who can read S3 and whether a bucket is public.',
          'You patch or rebuild images for CVEs in your layers.',
          'You respond when GuardDuty says a key was stolen.',
        ],
      },
      {
        heading: 'Implement: baseline account hygiene (day one)',
        body: ['Do these before you build fancy architecture.'],
        steps: [
          'Enable MFA on the root user; lock root keys (do not create root access keys).',
          'Create an admin IAM role/user for humans with MFA required; stop using root daily.',
          'Pick a home Region (e.g. ap-southeast-1) and stick to it unless you have a reason.',
          'Enable CloudTrail (all regions) to an S3 bucket with limited write access.',
          'Turn on GuardDuty in that account/Region.',
          'Enable S3 Block Public Access at the account level.',
          'Set a billing alarm (CloudWatch + SNS email) so surprises show up early.',
        ],
      },
      {
        heading: 'Multi-account sketch (when you outgrow one account)',
        body: [
          'Common pattern: management account + security tooling account + workload accounts (dev/stage/prod). Use AWS Organizations and SCPs to forbid dangerous actions org-wide (for example, disabling CloudTrail or creating public buckets).',
        ],
        checklist: [
          'Root is vaulted with MFA; daily work uses IAM Identity Center or IAM roles.',
          'CloudTrail is on and monitored.',
          'GuardDuty is on.',
          'Account-level S3 Block Public Access is on.',
          'Billing/cost anomaly alerts exist.',
          'You know which Region production data must stay in.',
        ],
        callout:
          'If you only implement one chapter this month, implement this baseline—most “AWS breaches” start with identity and exposure mistakes.',
      },
    ],
  },
  {
    id: 'aws-building-blocks',
    order: 6,
    title: 'Core AWS building blocks',
    subtitle: 'EC2, Lambda, S3, RDS, IAM, and VPC—with build patterns you can copy.',
    minutes: '22 min',
    tags: ['Basics', 'AWS'],
    relatedDrillIds: ['what-are-ec2-lambda', 'how-aws-controls-fit'],
    relatedTermIds: [
      'ec2-basics',
      'lambda-basics',
      's3-basics',
      'rds-basics',
      'ecs-basics',
      'api-gateway-basics',
      'cloudwatch-basics',
      'aws-iam',
      'aws-iam-role',
      'aws-security-group',
      'aws-vpc',
    ],
    blocks: [
      {
        heading: 'EC2 — rented virtual server',
        body: [
          'Use EC2 when you need a long-running OS you control (legacy apps, special agents). Prefer SSM Session Manager over opening SSH to 0.0.0.0/0.',
        ],
        steps: [
          'Create/use a VPC with private subnets for app instances.',
          'Launch instance with an IAM instance profile (no static keys on disk).',
          'Security group: allow only the load balancer SG to hit app port 3000; no inbound 22 from the world.',
          'Install SSM agent (Amazon Linux usually has it); connect via Session Manager.',
          'Put the app behind an ALB; terminate TLS on the ALB.',
          'Automate builds with an AMI pipeline or, better, migrate to containers when ready.',
        ],
        example: {
          title: 'Security group idea (conceptual)',
          code: `ALB SG: inbound 443 from 0.0.0.0/0 (or your WAF/CloudFront only)
App SG: inbound 3000 from ALB SG only
App SG: outbound HTTPS to VPC endpoints / needed APIs
No inbound 22 from 0.0.0.0/0`,
        },
      },
      {
        heading: 'Lambda — event-driven functions',
        body: [
          'Use Lambda for APIs (with API Gateway), queue workers, scheduled jobs, and S3 event processing. Keep packages small; set least-privilege execution roles.',
        ],
        steps: [
          'Write a handler (e.g. Node/Python) that reads event input and returns a response.',
          'Create an execution role with only the actions you need (s3:GetObject on one prefix, not s3:*).',
          'Set timeout/memory consciously; enable CloudWatch Logs.',
          'For HTTP: API Gateway HTTP API → Lambda; add auth (JWT/IAM) before going public.',
          'Scan dependencies (SCA) in CI; pin versions in lockfile.',
          'Store secrets in Secrets Manager / SSM; retrieve at runtime—do not hardcode.',
        ],
        example: {
          title: 'IAM policy sketch for a Lambda that reads one bucket prefix',
          code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject"],
      "Resource": ["arn:aws:s3:::my-app-uploads/incoming/*"]
    },
    {
      "Effect": "Allow",
      "Action": ["logs:CreateLogGroup","logs:CreateLogStream","logs:PutLogEvents"],
      "Resource": "*"
    }
  ]
}`,
        },
      },
      {
        heading: 'S3 — object storage done safely',
        body: [
          'Block public access, encrypt with SSE-S3 or SSE-KMS, use bucket policies sparingly and specifically, enable access logging or CloudTrail data events for sensitive buckets.',
        ],
        checklist: [
          'Account + bucket Block Public Access enabled.',
          'Default encryption on.',
          'Bucket policy has no Principal \"*\" Allow unless it is a deliberate static website with no sensitive data.',
          'Lifecycle rules for logs/temp prefixes.',
          'Least-privilege IAM for apps (prefix-level).',
        ],
      },
      {
        heading: 'RDS — managed database',
        body: [
          'Place DB in private subnets, security group only from app SG, encryption at rest on, automated backups on, credentials in Secrets Manager, IAM auth if supported.',
        ],
        steps: [
          'Create subnet group from private subnets only.',
          'Create SG: inbound 5432/3306 from app SG only.',
          'Enable encryption + backups + deletion protection for prod.',
          'Rotate master user via Secrets Manager rotation where possible.',
          'Never expose RDS publicly “just for a laptop”—use VPN/SSM bastion/port forwarding.',
        ],
      },
      {
        heading: 'Wire a beginner-safe reference architecture',
        body: [
          'Internet → (optional CloudFront/WAF) → ALB or API Gateway → ECS/Fargate or Lambda → RDS in private subnet + S3 for objects. CloudWatch for logs/metrics; IAM roles everywhere; no long-lived keys on servers.',
        ],
        callout:
          'If SSH from the whole internet is open, stop and fix that before any feature work. Exposure beats clever architecture every time.',
      },
    ],
  },
  {
    id: 'security-testing',
    order: 7,
    title: 'Security testing types',
    subtitle: 'Wire SAST, SCA, DAST, and image scans into CI with policies you can enforce.',
    minutes: '16 min',
    tags: ['Testing'],
    relatedDrillIds: ['how-scanners-differ', 'finding-triage'],
    relatedTermIds: ['sast', 'sca', 'dast', 'container-scan', 'false-positive', 'cve', 'cvss'],
    blocks: [
      {
        heading: 'Choose tools by layer',
        body: [
          'SAST → your code. SCA → your dependencies. Image scan → OS/app layers in containers. DAST → running app behavior (authz, misconfig).',
        ],
      },
      {
        heading: 'Implement SCA in a Node repo this afternoon',
        body: ['Lockfiles first, then fail the build on fixable criticals.'],
        steps: [
          'Commit package-lock.json / pnpm-lock.yaml (never float production installs).',
          'CI: npm ci (not npm install) for reproducible builds.',
          'Add osv-scanner or npm audit; start by failing on critical with available fixes.',
          'Schedule Dependabot/Renovate for PRs.',
          'For each ignored CVE: ticket, owner, expiry, compensating control.',
        ],
        example: {
          title: 'CI snippet idea',
          code: `- name: SCA
  run: |
    npm ci
    npx osv-scanner@latest -L package-lock.json --fail-on-vuln`,
        },
      },
      {
        heading: 'Implement SAST without destroying trust',
        body: [
          'Turn rules on in audit mode, measure false positives for two sprints, then enforce. Require evidenced suppressions (file, rule, reason, expiry)—never “delete the rule pack.”',
        ],
        steps: [
          'Add Semgrep or CodeQL workflow on pull_request.',
          'Publish findings as PR comments.',
          'Block merge on severity=ERROR after a trial period.',
          'Document how to mark false positives in CONTRIBUTING.md.',
        ],
      },
      {
        heading: 'Image scan + light DAST',
        body: [
          'Image: trivy/grype/Inspector in CI before push to prod registry. DAST: start with authenticated ZAP baseline against staging, or API security tests for IDOR on new endpoints.',
        ],
        checklist: [
          'PR: secrets scan + SCA + SAST (agreed severities).',
          'Release: image scan on the digest you will deploy.',
          'Staging: DAST/authz tests for critical flows.',
          'Triage SLA: critical reachable ≤ 7 days (pick a number and keep it).',
        ],
        callout:
          'CVSS is a signal, not a decision. Ask: is it reachable, is there a fix, is data sensitive?',
      },
    ],
  },
  {
    id: 'secrets-identity',
    order: 8,
    title: 'Secrets & identity',
    subtitle: 'Remove long-lived keys and wire OIDC → AWS roles you can copy.',
    minutes: '18 min',
    tags: ['Identity', 'Secrets'],
    relatedDrillIds: ['how-secrets-move', 'secrets-sprawl'],
    relatedTermIds: [
      'secrets',
      'oidc',
      'least-privilege',
      'aws-iam',
      'aws-iam-role',
      'aws-sts',
      'aws-secrets-manager',
      'aws-irsa',
    ],
    blocks: [
      {
        heading: 'Incident order when a key leaks',
        body: ['Speed beats perfect forensics while the key still works.'],
        steps: [
          'Disable/rotate the credential immediately.',
          'Check CloudTrail for use outside expected IP/roles; GuardDuty for related findings.',
          'Purge from git history if committed (filter-repo/BFG) and rotate again after purge.',
          'Invalidate CI caches; revoke GitHub Actions secrets that held it.',
          'Write the postmortem: how it entered git/logs and which control prevents recurrence.',
        ],
      },
      {
        heading: 'Implement: GitHub Actions OIDC → AWS IAM role',
        body: [
          'This replaces AKIA… keys in GitHub secrets for cloud deploys. Create an IAM OIDC provider for token.actions.githubusercontent.com, then a role trust policy limited to your repo/environment.',
        ],
        example: {
          title: 'Trust policy sketch (tighten sub to your repo!)',
          code: `{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": {"Federated": "arn:aws:iam::123456789012:oidc-provider/token.actions.githubusercontent.com"},
    "Action": "sts:AssumeRoleWithWebIdentity",
    "Condition": {
      "StringEquals": {
        "token.actions.githubusercontent.com:aud": "sts.amazonaws.com"
      },
      "StringLike": {
        "token.actions.githubusercontent.com:sub": "repo:ORG/REPO:*"
      }
    }
  }]
}`,
        },
        steps: [
          'Create OIDC provider in IAM for GitHub.',
          'Create deploy role with trust policy scoped to repo + environment.',
          'Attach least-privilege permissions (e.g., ecr:PutImage on one repo).',
          'In Actions: permissions: id-token: write, then aws-actions/configure-aws-credentials with role-to-assume.',
          'Delete old static access keys from GitHub secrets.',
        ],
      },
      {
        heading: 'App secrets at runtime',
        body: [
          'Store DB passwords in AWS Secrets Manager or SSM SecureString. Grant the task role / Lambda role secretsmanager:GetSecretValue on that ARN only. Rotate on a schedule.',
        ],
        checklist: [
          'No secrets in git history (scan enabled).',
          'No long-lived cloud keys in CI.',
          'OIDC role scoped to one repo/environment.',
          'Runtime role can read only its secret ARNs.',
          'CI logs redact secret values; scripts never echo them.',
        ],
        callout:
          'Base64 is not encryption. “Private repo” is not a control. Chat paste is not a vault.',
      },
    ],
  },
  {
    id: 'gates-and-response',
    order: 9,
    title: 'Gates, findings & response',
    subtitle: 'Write an enforceable gate policy and a first incident playbook.',
    minutes: '16 min',
    tags: ['Governance', 'Operations'],
    relatedDrillIds: ['how-policy-gates-decide', 'shift-left-sprint', 'supply-chain-runtime'],
    relatedTermIds: [
      'policy-gate',
      'risk-acceptance',
      'remediation',
      'runtime',
      'aws-guardduty',
      'aws-cloudtrail',
      'supply-chain',
    ],
    blocks: [
      {
        heading: 'Write the gate policy as pass/fail rules',
        body: [
          'Ambiguous policy becomes bypass culture. Publish rules in the engineering handbook and encode them in CI.',
        ],
        example: {
          title: 'Example release gate policy (adapt numbers)',
          code: `FAIL merge/deploy when:
- secret scanning finds a verified secret
- SCA: critical CVE, reachable/fix available, age > 7 days without exception
- SAST: high/error with no evidenced false-positive suppression
- Image scan: critical OS CVE in app-owned layers without exception
- IaC: public S3 / 0.0.0.0:22 / privileged:true in prod manifests

WARN (do not fail yet) for 30 days, then FAIL:
- medium SCA with fix available
- missing encryption flags on new resources`,
        },
      },
      {
        heading: 'Exception process you can run',
        body: ['Exceptions keep gates honest under deadline pressure.'],
        steps: [
          'Open a ticket: risk, service, severity, why now, compensating control.',
          'Named approver (eng manager or security champion) + expiry date ≤ 30/90 days.',
          'Link exception ID in the CI allowlist config—not a Slack thumbs-up.',
          'Calendar reminder to revoke; expired exceptions fail the build again.',
        ],
      },
      {
        heading: 'First production response playbook',
        body: [
          'When GuardDuty/runtime alerts fire (stolen key, crypto miner, reverse shell):',
        ],
        steps: [
          'Page on-call; declare an incident channel.',
          'Contain: isolate instance/task (SG deny, scale to zero, disable key).',
          'Preserve evidence: snapshot volumes/logs; export relevant CloudTrail events.',
          'Eradicate: redeploy known-good image digest; rotate all touched credentials.',
          'Recover: verify health checks; watch metrics/alerts for 24h.',
          'Learn: root cause + one preventive control added to the pipeline within a week.',
        ],
        checklist: [
          'Gate policy is written and linked from CONTRIBUTING.',
          'Branch protection requires the security jobs.',
          'Exception template exists in the issue tracker.',
          'On-call knows where CloudTrail and GuardDuty live.',
          'Rollback command/docs exist per service.',
        ],
        callout:
          'Prevention without detection is fragile; detection without containment steps is theater. Implement both.',
      },
    ],
  },
]

export function getExplainer(id: string): ExplainerChapter | undefined {
  return explainers.find((chapter) => chapter.id === id)
}

export const explainersSorted = [...explainers].sort((a, b) => a.order - b.order)
