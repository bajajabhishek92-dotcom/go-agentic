import type { Scenario } from '../types'

export const containerIacScenario: Scenario = {
  id: 'image-iac-gates',
  order: 4,
  track: 'range',
  level: 'operator',
  title: 'Image & IaC Gates',
  shortTitle: 'Image + IaC',
  duration: '10 min',
  difficulty: 'Core',
  blurb:
    'Configure container and Terraform policy gates. Decide what fails the deploy—and what is theater.',
  objectives: [
    'Interpret image scan results vs. base-image debt',
    'Catch dangerous IaC misconfigurations',
    'Design gates that engineers can actually live with',
  ],
  themes: ['Containers', 'IaC', 'Policy Gates'],
  accent: '#3F6212',
  steps: [
    {
      id: 'image',
      title: 'The Fat Image',
      narrative:
        'Your service image is based on a 14-month-old distro tag. Scanner reports 2 critical OS CVEs in packages you do not call directly, plus one high CVE in the app’s own layer.',
      prompt: 'What fails the gate?',
      kind: 'gate',
      conceptIds: ['container-scan', 'policy-gate'],
      choices: [
        {
          id: 'app-plus-rebuild',
          label: 'Fail on app-layer high/critical; require base image rebuild within SLA',
          detail: 'Separate ownership: app vs. platform image.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Good gate design. You block what the team can fix now and track base-image debt with an owner.',
          nextStepId: 'iac',
        },
        {
          id: 'ignore-os',
          label: 'Ignore all OS CVEs forever; only scan app languages',
          detail: 'Reduce ticket noise.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'OS packages still get exploited. Ignoring them is how “clean app, dirty VM” incidents happen.',
          nextStepId: 'iac',
        },
        {
          id: 'block-everything',
          label: 'Block deploy on any CVE including unscored noise',
          detail: 'Maximum strictness.',
          consequence: 'mixed',
          scoreDelta: 1,
          feedback:
            'Without severity, fixability, and exceptions, the gate becomes a bypass magnet.',
          nextStepId: 'iac',
        },
      ],
    },
    {
      id: 'iac',
      title: 'Terraform Surprises',
      narrative:
        'IaC scan highlights three changes in a PR: an S3 bucket with public ACL “for a partner demo,” a security group opening 0.0.0.0/0 to SSH, and an RDS instance without encryption flagged as low.',
      prompt: 'Which do you hard-fail?',
      kind: 'triage',
      multiSelect: true,
      minSelect: 1,
      maxSelect: 3,
      conceptIds: ['iac', 'policy-gate'],
      choices: [
        {
          id: 'public-bucket',
          label: 'Public S3 ACL',
          detail: 'Classic data exposure pattern.',
          consequence: 'strong',
          scoreDelta: 2,
          feedback: 'Hard-fail. Partner demos do not justify public object stores with customer data adjacency.',
          tags: ['must'],
        },
        {
          id: 'open-ssh',
          label: 'SSH open to the world',
          detail: 'Operational convenience for a jump box.',
          consequence: 'strong',
          scoreDelta: 2,
          feedback: 'Hard-fail. Use SSM/VPN/bastion patterns—not 0.0.0.0/0:22.',
          tags: ['must'],
        },
        {
          id: 'rds-encrypt',
          label: 'RDS encryption-at-rest missing (low)',
          detail: 'Important, but maybe warn on first offense.',
          consequence: 'mixed',
          scoreDelta: 1,
          feedback:
            'Often a warn→fail rollout is fine—but do not treat it as irrelevant if data classification is high.',
          tags: ['context'],
        },
      ],
    },
    {
      id: 'k8s',
      title: 'Pod Privilege',
      narrative:
        'A Helm chart sets privileged: true and mounts the docker socket “so the debug sidecar works.” Prod promote is waiting.',
      prompt: 'Policy decision?',
      kind: 'choice',
      conceptIds: ['iac', 'container-scan', 'runtime'],
      choices: [
        {
          id: 'deny-privileged',
          label: 'Deny privileged + host mounts in prod namespaces; provide a secure debug path',
          detail: 'Admission policy with an approved break-glass.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'This is modern Kubernetes security baseline—and it still allows controlled debugging.',
          nextStepId: 'rollout',
        },
        {
          id: 'allow-prod',
          label: 'Allow in prod; trust the team’s judgment',
          detail: 'Keep developer freedom.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Docker socket mounts are near-root on the node. Judgment does not scale across every PR.',
          nextStepId: 'rollout',
        },
        {
          id: 'warn-only',
          label: 'Warn forever, never enforce',
          detail: 'Visibility project.',
          consequence: 'mixed',
          scoreDelta: 1,
          feedback:
            'Warnings without a date to enforce become wallpaper. Prefer warn with an enforcement deadline.',
          nextStepId: 'rollout',
        },
      ],
    },
    {
      id: 'rollout',
      title: 'Gate Rollout Strategy',
      narrative:
        'Platform engineering asks how to introduce the new policies across 60 services.',
      prompt: 'Pick the rollout pattern.',
      kind: 'choice',
      conceptIds: ['policy-gate', 'shift-left'],
      choices: [
        {
          id: 'warn-then-enforce',
          label: 'Audit mode → PR comments → enforce on new changes → enforce fleet-wide',
          detail: 'Measured ratchet.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'This is how policy lands without mutiny—and still ends in real enforcement.',
        },
        {
          id: 'big-bang',
          label: 'Enforce everything tomorrow morning org-wide',
          detail: 'Rip the bandage.',
          consequence: 'mixed',
          scoreDelta: 1,
          feedback:
            'Sometimes necessary for active exploitation—but usually creates emergency exceptions galore.',
        },
        {
          id: 'optional-forever',
          label: 'Make all checks optional dashboards',
          detail: 'No broken builds.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Dashboards without gates rarely change merge behavior.',
        },
      ],
    },
  ],
  debrief: {
    summary:
      'Container and IaC security succeed when gates match fix ownership and roll out as a ratchet—not a surprise wall.',
    whyItMatters:
      'Misconfigured cloud and privileged workloads are still top breach ingredients—and they are preventable in code review.',
    takeaways: [
      'Treat app-layer and base-image findings with clear owners and SLAs.',
      'Public storage and world-open SSH are hard-fail defaults.',
      'Privileged pods and docker.sock in prod need admission controls, not vibes.',
    ],
    relatedConcepts: ['container-scan', 'iac', 'policy-gate', 'shift-left', 'runtime'],
  },
}
