import type { Scenario } from '../types'

export const secretsScenario: Scenario = {
  id: 'secrets-sprawl',
  order: 2,
  track: 'range',
  level: 'operator',
  title: 'Secrets in the Wild',
  shortTitle: 'Secrets',
  duration: '9 min',
  difficulty: 'Intro',
  blurb:
    'A cloud key leaked. Trace how it escaped, contain the blast, and redesign how credentials move.',
  objectives: [
    'Recognize common secret leak paths',
    'Practice contain → rotate → eradicate order',
    'Choose durable secrets management over quick hacks',
  ],
  themes: ['Secrets', 'Remediation', 'CI/CD'],
  accent: '#C2410C',
  steps: [
    {
      id: 'alert',
      title: 'Pager at 06:12',
      narrative:
        'AWS GuardDuty flags credential use from an IP in a country you do not operate in. The access key belongs to a CI deploy user. GitHub secret scanning also just emailed you.',
      prompt: 'First move?',
      kind: 'choice',
      conceptIds: ['secrets', 'runtime'],
      choices: [
        {
          id: 'disable-key',
          label: 'Disable/rotate the key immediately, then investigate',
          detail: 'Contain first; forensics second.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Correct instinct. Containment beats perfect root-cause while an attacker still has keys.',
          nextStepId: 'source',
        },
        {
          id: 'investigate-first',
          label: 'Leave the key active to watch the attacker',
          detail: 'Collect IOCs before they notice.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Tempting for threat intel, dangerous for cloud estates. Live keys burn money and data.',
          nextStepId: 'source',
        },
        {
          id: 'revoke-all-ci',
          label: 'Wipe every CI credential org-wide without a recovery plan',
          detail: 'Maximum lockdown.',
          consequence: 'mixed',
          scoreDelta: 1,
          feedback:
            'You stopped the bleed but may create a longer outage than needed. Scope containment to the exposed identity first.',
          nextStepId: 'source',
        },
      ],
    },
    {
      id: 'source',
      title: 'Where Did It Leak?',
      narrative:
        'Three candidates appear: a .env committed two months ago (later deleted), a screenshot in Slack, and a pipeline log printing process.env.',
      prompt: 'Which is the most likely durable leak path to prioritize?',
      kind: 'triage',
      conceptIds: ['secrets', 'cicd'],
      choices: [
        {
          id: 'git-history',
          label: 'Git history — deleted files still exist in commits',
          detail: 'Scrapers and mirrors retain old blobs.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Yes. “We deleted it” is not remediation. History, forks, and caches keep secrets alive.',
          nextStepId: 'fix',
        },
        {
          id: 'slack-only',
          label: 'Only the Slack screenshot — chat is the real problem',
          detail: 'Ignore git; focus on messaging hygiene.',
          consequence: 'mixed',
          scoreDelta: 1,
          feedback:
            'Chat leaks matter, but automated git scraping is a higher-volume, more reliable attacker path.',
          nextStepId: 'fix',
        },
        {
          id: 'logs-ignore-git',
          label: 'Pipeline logs only — git delete already fixed it',
          detail: 'Assume history is irrelevant.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Logs are a real issue, but dismissing git history is a classic false sense of security.',
          nextStepId: 'fix',
        },
      ],
    },
    {
      id: 'fix',
      title: 'Stop the Next Leak',
      narrative:
        'You rotated keys and purged the commit from the default branch (and opened a history rewrite plan). Now redesign the system so humans are not the secret store.',
      prompt: 'Pick the durable control set.',
      kind: 'configure',
      multiSelect: true,
      minSelect: 2,
      maxSelect: 3,
      conceptIds: ['secrets', 'policy-gate', 'cicd'],
      choices: [
        {
          id: 'vault-oidc',
          label: 'OIDC from CI → cloud roles (no long-lived keys in GitHub)',
          detail: 'Short-lived federation.',
          consequence: 'strong',
          scoreDelta: 2,
          feedback: 'Federation removes standing credentials from the repo and Actions secrets sprawl.',
          tags: ['best'],
        },
        {
          id: 'pre-receive',
          label: 'Pre-commit + server-side secret scanning that blocks pushes',
          detail: 'Defense in depth at the VCS boundary.',
          consequence: 'strong',
          scoreDelta: 2,
          feedback: 'Catches accidents before they enter shared history.',
          tags: ['best'],
        },
        {
          id: 'base64',
          label: 'Base64-encode secrets in the repo “for obfuscation”',
          detail: 'Quick win without new infra.',
          consequence: 'weak',
          scoreDelta: -1,
          feedback: 'Encoding is not encryption. Attackers decode it in seconds.',
          tags: ['anti'],
        },
        {
          id: 'env-example-only',
          label: 'Document .env.example and trust developers',
          detail: 'Culture over tooling.',
          consequence: 'mixed',
          scoreDelta: 0,
          feedback: 'Docs help, but without scanning and federation, leaks recur.',
          tags: ['partial'],
        },
        {
          id: 'log-redaction',
          label: 'CI log redaction + ban echoing secrets in scripts',
          detail: 'Close the noisy log path.',
          consequence: 'strong',
          scoreDelta: 1,
          feedback: 'Essential hygiene alongside vault/OIDC patterns.',
          tags: ['best'],
        },
      ],
    },
    {
      id: 'wrap',
      title: 'Incident Closed?',
      narrative:
        'Security wants a one-line lesson for the all-hands.',
      prompt: 'Which statement matches what you practiced?',
      kind: 'choice',
      conceptIds: ['secrets', 'remediation'],
      choices: [
        {
          id: 'lesson-good',
          label: 'Contain → rotate → eradicate from history → prevent with OIDC + scanning',
          detail: 'Order of operations matters.',
          consequence: 'strong',
          scoreDelta: 2,
          feedback: 'That sequence is the professional incident muscle memory.',
        },
        {
          id: 'lesson-bad',
          label: 'If it is not in the latest commit, it is gone',
          detail: 'Keep it simple for engineers.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback: 'Teaching that myth guarantees a repeat incident.',
        },
      ],
    },
  ],
  debrief: {
    summary:
      'Secret incidents are won by fast containment and lost by believing deletion equals eradication.',
    whyItMatters:
      'Cloud keys in git are still among the highest-ROI attacker finds—fully automated at internet scale.',
    takeaways: [
      'Disable or rotate first; investigate with the bleeding stopped.',
      'Git history, forks, CI logs, and chat are all secret reservoirs.',
      'Prefer short-lived OIDC/workload identity and push-blocking secret scanners over long-lived keys.',
    ],
    relatedConcepts: ['secrets', 'cicd', 'policy-gate', 'runtime', 'remediation'],
  },
}
