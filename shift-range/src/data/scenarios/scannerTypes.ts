import type { Scenario } from '../types'

export const scannerTypesScenario: Scenario = {
  id: 'how-scanners-differ',
  order: 102,
  track: 'fundamentals',
  level: 'builder',
  title: 'How Scanners Differ',
  shortTitle: 'Scanner Types',
  duration: '8 min',
  difficulty: 'Intro',
  blurb:
    'Match findings to SAST, SCA, DAST, and image scanning—and learn what each tool can and cannot see.',
  objectives: [
    'Distinguish SAST, SCA, DAST, and container scanning',
    'Pick the right tool for a symptom',
    'Expect false positives and plan triage',
  ],
  themes: ['SAST', 'SCA', 'DAST', 'Containers'],
  accent: '#1D4E89',
  steps: [
    {
      id: 'match-sast',
      title: 'Source Says What?',
      narrative:
        'A reviewer spots string-built SQL in a handler. The app is not running yet—only the PR diff exists.',
      prompt: 'Which scanner family is designed for this moment?',
      kind: 'choice',
      conceptIds: ['sast', 'shift-left'],
      choices: [
        {
          id: 'sast',
          label: 'SAST — static analysis of code without executing it',
          detail: 'Looks for insecure patterns in source/bytecode.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'SAST shines pre-runtime: injection patterns, weak crypto, insecure APIs in the diff.',
          nextStepId: 'match-sca',
        },
        {
          id: 'dast-early',
          label: 'DAST — attack the staging URL immediately',
          detail: 'Black-box probe.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'There is no running app on a raw PR yet. DAST needs a live target.',
          nextStepId: 'match-sca',
        },
        {
          id: 'image-early',
          label: 'Container image scan of production',
          detail: 'Check the live cluster image.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Image scanning is about shipped layers—not a line of SQL in an unmerged PR.',
          nextStepId: 'match-sca',
        },
      ],
    },
    {
      id: 'match-sca',
      title: 'Somebody Else’s Bug',
      narrative:
        'A critical RCE is announced in a popular JSON library. Your app imports it transitively.',
      prompt: 'What finds this class of issue?',
      kind: 'choice',
      conceptIds: ['sca', 'cve', 'sbom'],
      choices: [
        {
          id: 'sca',
          label: 'SCA — map dependencies to known CVEs / advisories',
          detail: 'Composition analysis + lockfiles/SBOM.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'SCA answers “do we ship a known-bad component?”—especially transitive ones humans forget.',
          nextStepId: 'match-dast',
        },
        {
          id: 'sast-dep',
          label: 'SAST alone — it will rewrite the library for you',
          detail: 'Static rules on vendor code.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'SAST may not even parse dependency internals; CVE matching is SCA’s job.',
          nextStepId: 'match-dast',
        },
        {
          id: 'human-memory',
          label: 'Engineer memory — someone will recall the import',
          detail: 'No tooling.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Transitive trees are too large for memory. That is why SBOMs and SCA exist.',
          nextStepId: 'match-dast',
        },
      ],
    },
    {
      id: 'match-dast',
      title: 'Only Happens Live',
      narrative:
        'Authenticated users can fetch another user’s invoice by swapping an ID. The code “looks fine” in review.',
      prompt: 'Which approach is most likely to catch this?',
      kind: 'choice',
      conceptIds: ['dast', 'idor', 'owasp'],
      choices: [
        {
          id: 'dast-authz',
          label: 'Authenticated DAST / security tests hitting the running API',
          detail: 'Exercise real authz paths.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Broken access control often needs a live app and two identities—classic DAST/e2e security territory.',
          nextStepId: 'noise',
        },
        {
          id: 'sca-authz',
          label: 'SCA of the web framework version',
          detail: 'Check for framework CVEs.',
          consequence: 'mixed',
          scoreDelta: 1,
          feedback:
            'Useful if the framework itself is vulnerable—but business logic IDOR is usually yours to test.',
          nextStepId: 'noise',
        },
        {
          id: 'image-authz',
          label: 'Scan the base image for OpenSSL CVEs',
          detail: 'Hardening the OS.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'OS CVEs matter, but they will not explain cross-user invoice access.',
          nextStepId: 'noise',
        },
      ],
    },
    {
      id: 'noise',
      title: 'The Scanner Cried Wolf',
      narrative:
        'SAST flags an issue. A five-minute review shows a safe API usage the rule misunderstands.',
      prompt: 'Healthy next step?',
      kind: 'choice',
      conceptIds: ['false-positive', 'sast', 'policy-gate'],
      choices: [
        {
          id: 'suppress-reason',
          label: 'Mark false positive with reason + scoped suppression; keep the rule',
          detail: 'Preserve signal.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Triage builds trust. Blind mute-all and blind block-all both fail teams.',
        },
        {
          id: 'delete-rules',
          label: 'Disable the entire rule pack forever',
          detail: 'Silence the pager.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'You removed one FP and also detection for the next real bug.',
        },
        {
          id: 'ignore-gate',
          label: 'Force-merge and never look at SAST again',
          detail: 'Velocity narrative.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'That trains the org that findings are theater.',
        },
      ],
    },
  ],
  debrief: {
    summary:
      'Scanners are specialized sensors: SAST sees code patterns, SCA sees components, DAST sees running behavior, image scanners see layers.',
    whyItMatters:
      'Using one tool as a silver bullet leaves whole attack classes unexamined—or floods you with noise.',
    takeaways: [
      'Match the symptom to the sensor before you buy another dashboard.',
      'SAST ≠ SCA ≠ DAST ≠ image scan—overlap exists, coverage does not.',
      'False positives need evidenced handling so gates stay believable.',
    ],
    relatedConcepts: ['sast', 'sca', 'dast', 'container-scan', 'false-positive', 'sbom', 'idor'],
  },
}
