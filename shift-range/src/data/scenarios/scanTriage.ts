import type { Scenario } from '../types'

export const scanTriageScenario: Scenario = {
  id: 'finding-triage',
  order: 3,
  track: 'range',
  level: 'operator',
  title: 'Finding Triage Desk',
  shortTitle: 'Triage',
  duration: '10 min',
  difficulty: 'Core',
  blurb:
    'SCA, SAST, and DAST just dumped 47 findings before a release train. Prioritize like an AppSec engineer.',
  objectives: [
    'Distinguish severity, exploitability, and reachability',
    'Spot likely false positives vs. ship-blockers',
    'Apply remediation tradeoffs under time pressure',
  ],
  themes: ['SCA', 'SAST', 'DAST', 'Remediation'],
  accent: '#1D4E89',
  steps: [
    {
      id: 'inbox',
      title: 'The Wall of Red',
      narrative:
        'Three scanners report at once. You have 90 minutes before the release freeze. You can deeply work maybe two items.',
      prompt: 'Which finding do you pick up first?',
      kind: 'triage',
      conceptIds: ['sca', 'sast', 'dast', 'remediation'],
      choices: [
        {
          id: 'rce-reachable',
          label: 'SCA: Critical RCE in a library your API imports on the request path',
          detail: 'Fix available; exploit PoC public.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Reachable + critical + public exploit = ship-blocker. This is the top of the queue.',
          nextStepId: 'sast-noise',
        },
        {
          id: 'css-medium',
          label: 'DAST: Medium reflected XSS on an internal admin host behind SSO',
          detail: 'Needs auth; limited user base.',
          consequence: 'mixed',
          scoreDelta: 1,
          feedback:
            'Real issue, lower urgency than internet-facing RCE. Schedule it—don’t lead with it under freeze.',
          nextStepId: 'sast-noise',
        },
        {
          id: 'license',
          label: 'SCA: GPL license flag on a build-time lint plugin',
          detail: 'Not shipped in the runtime image.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'License hygiene matters, but it is not today’s security freeze item versus reachable RCE.',
          nextStepId: 'sast-noise',
        },
      ],
    },
    {
      id: 'sast-noise',
      title: 'SAST Says “SQL Injection”',
      narrative:
        'A SAST rule flags string concatenation near a database call. The code uses a typed ORM parameter API on the next line. The engineer is furious.',
      prompt: 'How do you handle it?',
      kind: 'choice',
      conceptIds: ['sast', 'policy-gate'],
      choices: [
        {
          id: 'verify-fp',
          label: 'Verify with code path review, mark false positive with rule suppression + reason',
          detail: 'Keep signal high for the team.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Triage builds trust. Blind “ignore all” and blind “block all” both destroy scanner credibility.',
          nextStepId: 'dast-auth',
        },
        {
          id: 'ignore-tool',
          label: 'Disable the entire SQL injection rule pack',
          detail: 'Stop the noise permanently.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'You removed one FP and also your detection for the next real injection.',
          nextStepId: 'dast-auth',
        },
        {
          id: 'force-rewrite',
          label: 'Demand a full rewrite before merge with no review',
          detail: 'Zero false positive tolerance.',
          consequence: 'mixed',
          scoreDelta: 1,
          feedback:
            'Wastes engineering time and breeds workarounds when the finding is already disproven.',
          nextStepId: 'dast-auth',
        },
      ],
    },
    {
      id: 'dast-auth',
      title: 'DAST Finds Broken Access Control',
      narrative:
        'Authenticated DAST shows user A can read user B’s invoice PDF by swapping an ID in the URL. SAST missed it. Product wants a “quick UI hide.”',
      prompt: 'Choose the remediation approach.',
      kind: 'choice',
      conceptIds: ['dast', 'remediation'],
      choices: [
        {
          id: 'server-authz',
          label: 'Fix authorization on the server; add a regression test; then release',
          detail: 'Enforce ownership checks in the API.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Access control is a server-side property. UI hides are not controls.',
          nextStepId: 'tradeoff',
        },
        {
          id: 'ui-hide',
          label: 'Hide the ID in the UI and ship',
          detail: 'Users will not notice the parameter.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Attackers do not use your UI. IDOR remains trivially exploitable.',
          nextStepId: 'tradeoff',
        },
        {
          id: 'waf-rule',
          label: 'Only add a WAF rule matching that PDF path pattern',
          detail: 'No code change this sprint.',
          consequence: 'mixed',
          scoreDelta: 1,
          feedback:
            'A temporary compensating control can buy time—but without a code fix and test, it will drift.',
          nextStepId: 'tradeoff',
        },
      ],
    },
    {
      id: 'tradeoff',
      title: 'One Slot Left',
      narrative:
        'The critical SCA package can be upgraded in 20 minutes with moderate regression risk, or you can pin and wait two sprints for a major version.',
      prompt: 'What is the right call before freeze?',
      kind: 'choice',
      conceptIds: ['sca', 'remediation', 'policy-gate'],
      choices: [
        {
          id: 'upgrade-test',
          label: 'Upgrade now, run focused regression + canary',
          detail: 'Accept short delay for real risk reduction.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'When exploitability is high and a fix exists, paying a small delivery tax is usually correct.',
        },
        {
          id: 'pin-accept',
          label: 'Pin forever and formally accept critical risk',
          detail: 'Protect the roadmap.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Risk acceptance is a tool—not a default for reachable critical RCEs with patches.',
        },
        {
          id: 'major-wait',
          label: 'Wait for the major rewrite in two sprints',
          detail: 'Avoid any dependency churn today.',
          consequence: 'mixed',
          scoreDelta: 1,
          feedback:
            'If you must delay, pair with mitigations and a dated exception—not silence.',
        },
      ],
    },
  ],
  debrief: {
    summary:
      'Triage is ranking by reachable impact, not by which scanner shouted loudest or which ticket is easiest.',
    whyItMatters:
      'Teams drown in findings. The skill that matters is separating ship-blockers from noise without becoming cynical.',
    takeaways: [
      'Prioritize reachable critical issues with public exploits first.',
      'False positives need evidenced suppression—not rule annihilation.',
      'Authorization bugs need server-side fixes; UI and WAF are not substitutes.',
    ],
    relatedConcepts: ['sca', 'sast', 'dast', 'policy-gate', 'remediation'],
  },
}
