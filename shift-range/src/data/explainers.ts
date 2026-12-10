export interface ExplainerBlock {
  heading: string
  body: string[]
  bullets?: string[]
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
    subtitle: 'App, code repo, server, and deploy—without assuming you work in tech yet.',
    minutes: '6 min',
    tags: ['Basics'],
    relatedDrillIds: ['what-is-app-and-deploy'],
    relatedTermIds: ['application', 'code-repo', 'commit-pr', 'server', 'deploy'],
    blocks: [
      {
        heading: 'What is an application?',
        body: [
          'An application (app) is software people use: a website, a mobile backend, an API that other programs call. It is made of code—instructions a computer follows.',
          'Until that code runs somewhere reachable, users cannot use the app. DevSecOps is about shipping those apps in a safer, repeatable way.',
        ],
      },
      {
        heading: 'Where does the code live?',
        body: [
          'Teams keep code in a repository (repo), usually with Git on GitHub/GitLab/Bitbucket. A commit is a saved change. A pull request (PR) asks others to review your commits before they join the main branch.',
        ],
        bullets: [
          'Repo = shared project history',
          'Commit = one saved change',
          'Pull request = “please review and merge this”',
        ],
      },
      {
        heading: 'Where does it run?',
        body: [
          'A server is a computer (physical or virtual) that runs the app and answers requests over the network. In the cloud, you often rent servers or services that act like them.',
        ],
      },
      {
        heading: 'What does “deploy” mean?',
        body: [
          'Deploy means taking a built version of the app and putting it where users can reach it. Before deploy, mistakes are mostly embarrassing. After deploy, mistakes can hurt customers—or help attackers.',
        ],
        callout:
          'Remember: repo holds code; servers/cloud run it; deploy is the handoff to the real world.',
      },
    ],
  },
  {
    id: 'containers',
    order: 2,
    title: 'Containers',
    subtitle: 'The lunchbox model: image vs container vs virtual machine.',
    minutes: '7 min',
    tags: ['Basics', 'Containers'],
    relatedDrillIds: ['what-is-a-container'],
    relatedTermIds: ['container', 'container-image', 'dockerfile', 'virtual-machine'],
    blocks: [
      {
        heading: 'Plain definition',
        body: [
          'A container packages an app with the files and settings it needs so it runs more consistently on different machines—like a lunchbox that keeps a meal together whether you eat at home or at the park.',
        ],
      },
      {
        heading: 'Image vs container',
        body: [
          'An image is the blueprint or frozen package (the recipe / meal kit). A container is a running instance of that image (the meal you are eating).',
          'You often build an image once, store it in a registry, then run many containers from it.',
        ],
        bullets: [
          'Image = package/template',
          'Container = running copy',
          'Dockerfile = recipe that builds the image',
        ],
      },
      {
        heading: 'Container vs virtual machine',
        body: [
          'A virtual machine (VM) is closer to renting a whole apartment with its own operating system. A container is closer to a locked room in a shared house—it shares more of the host OS and usually starts faster and lighter.',
        ],
        callout:
          'Containers are not automatically secure. Old software inside an image is still a risk—that is why teams scan images.',
      },
    ],
  },
  {
    id: 'pipelines',
    order: 3,
    title: 'Pipelines (CI/CD)',
    subtitle: 'An assembly line from “I changed code” to “it might go live.”',
    minutes: '7 min',
    tags: ['Basics', 'CI/CD'],
    relatedDrillIds: ['what-is-a-pipeline', 'how-pipeline-flows'],
    relatedTermIds: ['cicd', 'continuous-integration', 'continuous-delivery', 'artifact', 'policy-gate'],
    blocks: [
      {
        heading: 'What a pipeline is',
        body: [
          'A CI/CD pipeline is an automated checklist/assembly line. When someone proposes a code change, machines run steps in order: check, build, test, and sometimes deploy.',
          'CI (continuous integration) means merging small changes often and verifying them automatically. CD means keeping software releasable—or automatically releasing good builds.',
        ],
      },
      {
        heading: 'A simple stage map',
        body: ['A beginner-friendly order looks like this:'],
        bullets: [
          'Change proposed (commit / pull request)',
          'Fast checks (lint, unit tests, basic security scans)',
          'Build a package/artifact (sometimes a container image)',
          'More tests',
          'Deploy only if checks pass (sometimes to staging first, then production)',
        ],
      },
      {
        heading: 'Why security belongs on the line',
        body: [
          'If security is only a meeting after launch, problems are expensive. If security checks are pipeline steps, issues show up while the author still remembers the change.',
        ],
        callout:
          'When someone says “fail the pipeline,” they mean: do not promote this change until the automated checklist passes.',
      },
    ],
  },
  {
    id: 'devsecops',
    order: 4,
    title: 'What DevSecOps means',
    subtitle: 'Ship software with security built into the workflow—not bolted on after.',
    minutes: '6 min',
    tags: ['Basics', 'Culture'],
    relatedDrillIds: ['what-is-devsecops-simple'],
    relatedTermIds: ['devsecops', 'shift-left', 'shift-right', 'defense-in-depth'],
    blocks: [
      {
        heading: 'The three words',
        body: [
          'Dev builds the app. Ops runs the app. Sec protects the app and its data. DevSecOps means those concerns share one delivery process instead of tossing work over walls and blaming each other later.',
        ],
      },
      {
        heading: 'Shift left (and right)',
        body: [
          'Shift left means finding issues earlier—during design, coding, and CI—when fixes are cheaper.',
          'Shift right means watching production too: runtime detection, canaries, and response when something still slips through.',
        ],
        callout:
          'DevSecOps is not “never ship.” It is safe speed: catch problems early, and still detect what you missed.',
      },
      {
        heading: 'What you practice in this app',
        body: [
          'Explainers teach the map. Starter drills check understanding. Builder drills show how tools fit. Range drills practice judgment under pressure.',
        ],
      },
    ],
  },
  {
    id: 'cloud-aws',
    order: 5,
    title: 'Cloud & AWS basics',
    subtitle: 'Renting computers, accounts, regions, and the shared responsibility model.',
    minutes: '8 min',
    tags: ['Basics', 'AWS'],
    relatedDrillIds: ['what-is-aws-basics'],
    relatedTermIds: [
      'cloud',
      'aws-account-basics',
      'region-az',
      'aws-shared-responsibility',
    ],
    blocks: [
      {
        heading: 'What “the cloud” means here',
        body: [
          'Cloud means renting compute, storage, and networking from a provider instead of buying your own data center. Amazon Web Services (AWS) is one major provider.',
        ],
      },
      {
        heading: 'Accounts and regions',
        body: [
          'An AWS account is your billed workspace. Resources you create live inside it. A Region is a geographic area (for example, Singapore). Availability Zones are separate data centers inside a Region.',
        ],
        bullets: [
          'Account ≈ workspace + bill + permission boundary',
          'Region ≈ where resources live geographically',
          'AZ ≈ separate facility inside a Region for resilience',
        ],
      },
      {
        heading: 'Shared responsibility (memorize this)',
        body: [
          'AWS secures the cloud platform (buildings, hardware, foundational services). You secure what you put in the cloud: identities, data, applications, and configurations.',
        ],
        callout:
          '“We moved to AWS, so we are secure” is a myth. Public storage and stolen keys still happen on AWS—those are usually customer-side failures.',
      },
    ],
  },
  {
    id: 'aws-building-blocks',
    order: 6,
    title: 'Core AWS building blocks',
    subtitle: 'EC2, Lambda, S3, RDS, and the services that connect and observe them.',
    minutes: '12 min',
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
      'elb-basics',
      'aws-iam',
      'aws-vpc',
      'aws-security-group',
    ],
    blocks: [
      {
        heading: 'Compute: EC2',
        body: [
          'EC2 (Elastic Compute Cloud) is a rented virtual computer in AWS—a VM you manage like a server. You choose size and operating system; it often stays running while your app needs it.',
          'People sometimes mistype it as “E3.” The real name is EC2.',
        ],
      },
      {
        heading: 'Compute: Lambda',
        body: [
          'Lambda runs a small piece of code when something happens (a file upload, an API call, a schedule) without you babysitting a full always-on server.',
          '“Serverless” means you do not manage the server OS—not that security disappears. You still secure the function’s permissions and dependencies.',
        ],
      },
      {
        heading: 'Storage and data: S3 and RDS',
        body: [
          'S3 is object/file storage organized in buckets—good for backups, images, logs, static files. A public bucket is like a shared folder open to the internet.',
          'RDS is a managed database (MySQL, Postgres, and more) where AWS handles much of the database server operations. Databases often hold the most sensitive data.',
        ],
      },
      {
        heading: 'Containers on AWS: ECS / Fargate',
        body: [
          'Once you know containers, ECS is a common place to run them on AWS. Fargate is a mode where you do not manage the underlying servers yourself.',
        ],
      },
      {
        heading: 'Front doors and traffic: API Gateway & load balancers',
        body: [
          'API Gateway is a front door for APIs: it receives HTTPS requests and forwards them to Lambda, containers, or other backends.',
          'A load balancer (ALB/ELB) spreads traffic across multiple servers or containers and often terminates HTTPS.',
        ],
      },
      {
        heading: 'Network and identity essentials',
        body: [
          'A VPC is your private network space in AWS. Security groups are virtual firewalls for allowed traffic (stateful rules).',
          'IAM controls who (people or workloads) can call which AWS APIs. Prefer roles and short-lived credentials over long-lived access keys.',
        ],
      },
      {
        heading: 'Eyes and ears: CloudWatch',
        body: [
          'CloudWatch provides metrics, logs, and alarms. You cannot operate or secure what you cannot see—and logs must not print secrets.',
        ],
        callout:
          'Learn services by the job they do (compute, store, front door, observe), then learn the security knobs for each.',
      },
    ],
  },
  {
    id: 'security-testing',
    order: 7,
    title: 'Security testing types',
    subtitle: 'SAST, SCA, DAST, and image scanning—what each one can see.',
    minutes: '9 min',
    tags: ['Testing'],
    relatedDrillIds: ['how-scanners-differ', 'finding-triage'],
    relatedTermIds: ['sast', 'sca', 'dast', 'container-scan', 'false-positive', 'cve', 'cvss'],
    blocks: [
      {
        heading: 'Why one scanner is not enough',
        body: [
          'Different tools see different layers of risk. Using one dashboard as a silver bullet leaves whole classes of bugs unexamined—or floods you with noise.',
        ],
      },
      {
        heading: 'SAST — Static Application Security Testing',
        body: [
          'Looks at source code (or bytecode) for insecure patterns without running the app. Great on pull requests for things like injection-prone patterns.',
          'It can produce false positives: findings that look scary but are not real in context. Triage matters.',
        ],
      },
      {
        heading: 'SCA — Software Composition Analysis',
        body: [
          'Checks the third-party libraries you depend on for known vulnerabilities (CVEs) and sometimes license risk. Modern apps are mostly other people’s code.',
        ],
      },
      {
        heading: 'DAST — Dynamic Application Security Testing',
        body: [
          'Probes a running app like an attacker. Useful for issues that only appear live—such as some access-control mistakes.',
        ],
      },
      {
        heading: 'Container / image scanning',
        body: [
          'Inspects container images for known-bad OS packages and other risks in the layers—because a clean app on a dirty base image still ships problems.',
        ],
        callout:
          'Match the symptom to the sensor: code patterns → SAST; library CVEs → SCA; live behavior → DAST; image layers → image scan.',
      },
    ],
  },
  {
    id: 'secrets-identity',
    order: 8,
    title: 'Secrets & identity',
    subtitle: 'Passwords, keys, and roles—how credentials should move (and where they leak).',
    minutes: '8 min',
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
    ],
    blocks: [
      {
        heading: 'What a secret is',
        body: [
          'A secret is a credential that proves identity or unlocks access: passwords, API keys, tokens, certificates. If an attacker gets it, they can often act as you.',
        ],
      },
      {
        heading: 'Where secrets must not live',
        body: [
          'Do not commit secrets into the repo (including “we deleted it later”—history keeps old files). Be careful with chat logs, screenshots, and CI logs that print environment variables.',
        ],
      },
      {
        heading: 'Better patterns',
        body: [
          'Prefer short-lived identity: CI assumes a cloud role temporarily (often via OIDC) instead of storing a long-lived access key for years.',
          'Use a secrets manager for values that must exist, rotate them, and grant least privilege—only the permissions needed.',
        ],
        callout:
          'Contain first (disable/rotate a leaked key), then eradicate from history, then prevent the next leak.',
      },
    ],
  },
  {
    id: 'gates-and-response',
    order: 9,
    title: 'Gates, findings & response',
    subtitle: 'How teams decide what blocks a release—and what to do when something still breaks.',
    minutes: '9 min',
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
        heading: 'Policy gates',
        body: [
          'A policy gate is an automated pass/fail control. Example: “do not deploy if there is a reachable critical vulnerability with a fix available.”',
          'Good gates use severity, reachability, and fixability—not “any yellow finding forever.” Exceptions should have an owner, expiry date, and compensating control.',
        ],
      },
      {
        heading: 'Triage in plain words',
        body: [
          'Triage means ranking work: what must block the release, what can wait, and what is scanner noise. Reachable critical issues with public exploits usually jump the queue.',
        ],
      },
      {
        heading: 'When prevention is not enough',
        body: [
          'Runtime detection watches live systems for weird behavior (GuardDuty-style alerts, odd network traffic, unexpected processes).',
          'Response usually means isolate, investigate, redeploy clean artifacts, and rotate credentials—not “file a ticket for next quarter” while a reverse shell is live.',
        ],
        callout:
          'DevSecOps is a loop: prevent → detect → respond. Shift-left reduces likelihood; runtime closes residual risk.',
      },
    ],
  },
]

export function getExplainer(id: string): ExplainerChapter | undefined {
  return explainers.find((chapter) => chapter.id === id)
}

export const explainersSorted = [...explainers].sort((a, b) => a.order - b.order)
