import type { Scenario } from '../types'

export const shiftLeftScenario: Scenario = {
  id: 'shift-left-sprint',
  order: 1,
  track: 'range',
  level: 'operator',
  title: 'Shift-Left Sprint',
  shortTitle: 'Shift Left',
  duration: '8 min',
  difficulty: 'Intro',
  blurb:
    'A release is slipping. Place security controls in the pipeline so you catch risk early without freezing delivery.',
  objectives: [
    'Place SAST, SCA, and secrets scanning where they belong',
    'Understand cost of late discovery vs. early gates',
    'Balance velocity with meaningful policy enforcement',
  ],
  themes: ['Shift Left', 'CI/CD', 'Policy Gates'],
  accent: '#0F766E',
  steps: [
    {
      id: 'intake',
      title: 'The Friday Release',
      narrative:
        'Your team ships a payments API tonight. Last quarter, a SQL injection reached production because security reviewed after staging. Leadership wants “faster and safer.” You own the pipeline redesign.',
      prompt: 'Where do you put your first security control?',
      kind: 'configure',
      pipelineHint: ['Commit', 'Build', 'Test', 'Staging', 'Prod'],
      conceptIds: ['shift-left', 'cicd'],
      choices: [
        {
          id: 'pr-sast',
          label: 'SAST + secrets scan on every pull request',
          detail: 'Block merge on high findings; feedback in minutes.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Strong shift-left move. Developers see issues while context is fresh, and secrets never land on main.',
          tags: ['sast', 'secrets'],
          nextStepId: 'dependency',
        },
        {
          id: 'staging-pentest',
          label: 'Manual pen test after staging deploy only',
          detail: 'Keep velocity high; security reviews once per release.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Late and sparse. Critical bugs slip between releases, and Friday ships become Friday fires.',
          tags: ['dast'],
          nextStepId: 'dependency',
        },
        {
          id: 'prod-waf',
          label: 'Rely on a production WAF and monitoring',
          detail: 'Detect and block attacks live; skip pre-prod gates.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Runtime defenses matter, but they are not a substitute for preventing known-bad code from shipping.',
          tags: ['runtime'],
          nextStepId: 'dependency',
        },
      ],
    },
    {
      id: 'dependency',
      title: 'The Dependency Bomb',
      narrative:
        'Build pulls 214 packages. A critical RCE lands in a transitive dependency tomorrow. You need SCA somewhere durable.',
      prompt: 'How do you wire Software Composition Analysis?',
      kind: 'choice',
      pipelineHint: ['PR', 'Nightly', 'Release'],
      conceptIds: ['sca', 'policy-gate'],
      choices: [
        {
          id: 'sca-pr-and-main',
          label: 'SCA on PR + fail release on critical CVEs with fix available',
          detail: 'Warn on medium; hard-fail critical/high with patches.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Policy with nuance: you block what is fixable and urgent, without freezing every medium forever.',
          nextStepId: 'gate-pressure',
        },
        {
          id: 'sca-advisory',
          label: 'SCA report attached to tickets; never fail the build',
          detail: 'Security reviews findings weekly.',
          consequence: 'weak',
          scoreDelta: 1,
          feedback:
            'Visibility without enforcement. Findings pile up until an incident forces a scramble.',
          nextStepId: 'gate-pressure',
        },
        {
          id: 'sca-block-all',
          label: 'Fail any build with any CVE of any severity',
          detail: 'Zero-tolerance gate from day one.',
          consequence: 'mixed',
          scoreDelta: 1,
          feedback:
            'Theoretically safe, operationally brittle. Teams will mute scanners or bypass the pipeline.',
          nextStepId: 'gate-pressure',
        },
      ],
    },
    {
      id: 'gate-pressure',
      title: 'The Gate Under Pressure',
      narrative:
        'SAST flags a high finding 40 minutes before cutover. Marketing already announced the feature. The engineer says it is a false positive.',
      prompt: 'What do you do?',
      kind: 'choice',
      conceptIds: ['policy-gate', 'remediation', 'sast'],
      choices: [
        {
          id: 'triage-evidence',
          label: 'Require a 10-minute triage with evidence, then exception or fix',
          detail: 'Document owner, expiry, and compensating control.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Policy stays credible. Exceptions are time-boxed and owned—not silent “just merge it” culture.',
        },
        {
          id: 'force-merge',
          label: 'Force-merge and “fix Monday”',
          detail: 'Protect the launch date at all costs.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'You taught the org that gates are optional when someone important is watching.',
        },
        {
          id: 'hard-block',
          label: 'Hard-block with no exception path',
          detail: 'Slip the release; no overrides exist.',
          consequence: 'mixed',
          scoreDelta: 2,
          feedback:
            'You protected the system, but without an exception process teams invent shadow pipelines.',
        },
      ],
    },
  ],
  debrief: {
    summary:
      'Shift left means putting fast, actionable security feedback where developers already work—and pairing it with gates that have a sane exception path.',
    whyItMatters:
      'Most breach stories are not “we lacked tools,” they are “we found it too late or ignored the finding.” Pipeline design is culture design.',
    takeaways: [
      'PR-time SAST/secrets + SCA with severity-aware gates catch the majority of preventable issues.',
      'Late-only testing or WAF-only strategies shift cost and blast radius rightward.',
      'Gates need triage and time-boxed exceptions or teams will route around them.',
    ],
    relatedConcepts: ['shift-left', 'cicd', 'sast', 'sca', 'policy-gate', 'remediation'],
  },
}
