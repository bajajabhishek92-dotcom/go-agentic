import type { Scenario } from '../types'

export const policyGateScenario: Scenario = {
  id: 'how-policy-gates-decide',
  order: 104,
  track: 'fundamentals',
  level: 'builder',
  title: 'How Policy Gates Decide',
  shortTitle: 'Policy Gates',
  duration: '8 min',
  difficulty: 'Intro',
  blurb:
    'Simulate a gate engine: severity, fixability, exceptions, and why “warn forever” is not a policy.',
  objectives: [
    'Separate severity from ship-blocking risk',
    'Use time-boxed exceptions with owners',
    'Roll gates out as a ratchet, not a surprise wall',
  ],
  themes: ['Policy Gates', 'Governance', 'Remediation'],
  accent: '#3F6212',
  steps: [
    {
      id: 'inputs',
      title: 'What the Gate Sees',
      narrative:
        'Your gate service receives three signals for a release candidate: CVSS 9.8 CVE with a fix available and reachable code; a medium SAST finding marked false-positive yesterday; a low IaC encryption warning on a non-prod sandbox.',
      prompt: 'Which signal should hard-fail promotion by default?',
      kind: 'triage',
      conceptIds: ['policy-gate', 'cvss', 'remediation'],
      choices: [
        {
          id: 'reachable-critical',
          label: 'Reachable critical CVE with an available fix',
          detail: 'High severity + exploit path + fixability.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Gates should weight impact, reachability, and whether a fix exists—not raw CVSS alone.',
          nextStepId: 'exception',
        },
        {
          id: 'fp',
          label: 'The already-triaged false positive',
          detail: 'Fail to be safe.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Re-blocking evidenced FPs trains people to bypass the gate.',
          nextStepId: 'exception',
        },
        {
          id: 'sandbox-low',
          label: 'The low sandbox encryption warning',
          detail: 'Fail everything labeled security.',
          consequence: 'mixed',
          scoreDelta: 1,
          feedback:
            'Context matters. Warn/educate on sandbox lows; save hard-fail for real blast radius.',
          nextStepId: 'exception',
        },
      ],
    },
    {
      id: 'exception',
      title: 'The Exception Path',
      narrative:
        'Product needs to ship tonight. The critical CVE fix causes a painful major-version bump. Leadership asks for an override.',
      prompt: 'What does a healthy exception look like?',
      kind: 'choice',
      conceptIds: ['risk-acceptance', 'policy-gate', 'remediation'],
      choices: [
        {
          id: 'owned-dated',
          label: 'Named owner, expiry date, compensating control, ticket to fix',
          detail: 'Time-boxed risk acceptance.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Exceptions keep policy real. Silent forever-overrides are just policy theater.',
          nextStepId: 'rollout',
        },
        {
          id: 'slack-ok',
          label: 'A thumbs-up emoji in Slack from someone senior',
          detail: 'Fast governance.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Emoji are not an audit trail, owner, or expiry.',
          nextStepId: 'rollout',
        },
        {
          id: 'no-exceptions',
          label: 'No exception mechanism ever—slip every release',
          detail: 'Purity.',
          consequence: 'mixed',
          scoreDelta: 1,
          feedback:
            'Rigid purity often births shadow pipelines. Prefer governed exceptions.',
          nextStepId: 'rollout',
        },
      ],
    },
    {
      id: 'rollout',
      title: 'Turning the Dial',
      narrative:
        'You are introducing image + IaC gates to 60 services that never had them.',
      prompt: 'Best rollout pattern?',
      kind: 'choice',
      conceptIds: ['policy-gate', 'shift-left', 'admission-control'],
      choices: [
        {
          id: 'ratchet',
          label: 'Audit → PR comments → enforce on new changes → fleet enforce',
          detail: 'Measured ratchet.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Teams can fix what they can see. Surprise walls create mutiny and bypasses.',
        },
        {
          id: 'big-bang',
          label: 'Enforce everything org-wide at 09:00 tomorrow',
          detail: 'Rip the bandage.',
          consequence: 'mixed',
          scoreDelta: 1,
          feedback:
            'Sometimes needed under active exploit—but usually floods emergency exceptions.',
        },
        {
          id: 'dashboard-only',
          label: 'Pretty dashboards forever, never fail a build',
          detail: 'Visibility project.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Without a dated path to enforcement, dashboards become wallpaper.',
        },
      ],
    },
  ],
  debrief: {
    summary:
      'A policy gate is a decision function: inputs (severity, reachability, fixability), outputs (pass/fail/exception), and a rollout strategy that keeps humans onboard.',
    whyItMatters:
      'Gates that people respect change merge behavior. Gates people hate get routed around.',
    takeaways: [
      'Hard-fail on reachable, fixable, high-impact risk—not every yellow finding.',
      'Exceptions need owner, expiry, and compensating control.',
      'Roll out as audit → warn → enforce.',
    ],
    relatedConcepts: [
      'policy-gate',
      'risk-acceptance',
      'cvss',
      'remediation',
      'shift-left',
      'admission-control',
    ],
  },
}
