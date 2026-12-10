import type { Scenario } from '../types'

export const secretsPathScenario: Scenario = {
  id: 'how-secrets-move',
  order: 103,
  track: 'fundamentals',
  level: 'builder',
  title: 'How Secrets Move',
  shortTitle: 'Secrets Path',
  duration: '8 min',
  difficulty: 'Intro',
  blurb:
    'Trace a cloud credential from “needed in CI” to a safe injection path—and spot the leaky shortcuts.',
  objectives: [
    'Contrast long-lived keys vs short-lived federation',
    'See how secrets enter builds without landing in git',
    'Recognize common leak reservoirs',
  ],
  themes: ['Secrets', 'OIDC', 'CI/CD'],
  accent: '#C2410C',
  steps: [
    {
      id: 'need',
      title: 'CI Needs Cloud Access',
      narrative:
        'Your deploy job must upload an artifact to object storage. A teammate pastes an access key into the workflow YAML “just for now.”',
      prompt: 'What is wrong with that shortcut?',
      kind: 'choice',
      conceptIds: ['secrets', 'cicd'],
      choices: [
        {
          id: 'git-forever',
          label: 'The key becomes part of git history—even if later deleted from HEAD',
          detail: 'Repos, forks, and mirrors keep it.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Exactly. “Temporary” keys in YAML are durable attacker loot.',
          nextStepId: 'better',
        },
        {
          id: 'fine-private',
          label: 'It is fine if the repo is private',
          detail: 'Private means safe.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Private repos leak via phishing, token theft, mis-clones, and insider risk every day.',
          nextStepId: 'better',
        },
        {
          id: 'encode',
          label: 'Base64 the key so it is “encrypted” in YAML',
          detail: 'Obfuscation as security.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Encoding is not encryption. Scanners and attackers decode it instantly.',
          nextStepId: 'better',
        },
      ],
    },
    {
      id: 'better',
      title: 'A Safer Path',
      narrative:
        'Platform engineering offers two patterns: store a long-lived key in the CI secret store, or use OIDC to assume a cloud role for each job.',
      prompt: 'Which is the more durable design?',
      kind: 'choice',
      conceptIds: ['oidc', 'secrets', 'least-privilege'],
      choices: [
        {
          id: 'oidc',
          label: 'OIDC federation — short-lived role assumption, no standing key in CI',
          detail: 'Identity instead of a shared secret.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Workload identity removes the class of “key sitting in Actions secrets for 18 months.”',
          nextStepId: 'inject',
        },
        {
          id: 'long-lived-secret-store',
          label: 'Long-lived key only in the CI secret store (not in git)',
          detail: 'Better than YAML, still standing credential.',
          consequence: 'mixed',
          scoreDelta: 2,
          feedback:
            'Better than git—but the key still exists to leak, and rotation is easy to forget.',
          nextStepId: 'inject',
        },
        {
          id: 'chat-ops',
          label: 'Paste the key into Slack when the job fails so someone can rerun locally',
          detail: 'Human break-glass.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Chat logs are another secret reservoir with worse audit trails.',
          nextStepId: 'inject',
        },
      ],
    },
    {
      id: 'inject',
      title: 'Injection Without Echo',
      narrative:
        'Even with OIDC, a script does `echo $AWS_SESSION_TOKEN` “for debugging,” and CI logs are retained 90 days.',
      prompt: 'What control belongs here?',
      kind: 'configure',
      conceptIds: ['secrets', 'policy-gate'],
      choices: [
        {
          id: 'redact-ban',
          label: 'Log redaction + ban echoing credentials + secret scanning on logs',
          detail: 'Close the noisy path.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Federation helps; operational hygiene still matters. Logs are a classic leak side channel.',
        },
        {
          id: 'longer-retention',
          label: 'Keep logs forever so forensics is easier',
          detail: 'More data is better.',
          consequence: 'mixed',
          scoreDelta: 1,
          feedback:
            'Retention without redaction expands the window secrets remain readable.',
        },
        {
          id: 'disable-oidc',
          label: 'Disable OIDC and go back to a static key in the repo',
          detail: 'Simplify.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'That solves a logging problem by recreating a worse secrets problem.',
        },
      ],
    },
  ],
  debrief: {
    summary:
      'Safe secret movement means: never commit credentials, prefer short-lived identity, and treat logs/chat/history as leak surfaces.',
    whyItMatters:
      'Most “sophisticated” cloud breaches still start with a boring leaked key.',
    takeaways: [
      'Git history keeps deleted secrets alive.',
      'OIDC/workload identity beats long-lived CI keys.',
      'Do not print credentials—redact and scan logs.',
    ],
    relatedConcepts: ['secrets', 'oidc', 'least-privilege', 'cicd', 'policy-gate'],
  },
}
