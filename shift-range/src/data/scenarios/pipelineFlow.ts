import type { Scenario } from '../types'

export const pipelineFlowScenario: Scenario = {
  id: 'how-pipeline-flows',
  order: 101,
  track: 'fundamentals',
  level: 'builder',
  title: 'How a Pipeline Flows',
  shortTitle: 'Pipeline Flow',
  duration: '7 min',
  difficulty: 'Intro',
  blurb:
    'Walk a commit through CI/CD stages and place the right kind of check at each stop.',
  objectives: [
    'Name what each pipeline stage is for',
    'Match security checks to the stage that can act on them',
    'See why promoting the same artifact matters',
  ],
  themes: ['CI/CD', 'Artifacts', 'Shift Left'],
  accent: '#0F766E',
  steps: [
    {
      id: 'commit',
      title: 'A Commit Lands',
      narrative:
        'Maya pushes a feature branch. The pipeline must decide what happens before anyone else builds on her change.',
      prompt: 'What belongs at the pull-request / commit stage?',
      kind: 'configure',
      pipelineHint: ['Commit/PR', 'Build', 'Test', 'Stage', 'Prod'],
      conceptIds: ['continuous-integration', 'sast', 'secrets', 'shift-left'],
      choices: [
        {
          id: 'fast-feedback',
          label: 'Fast feedback: lint, unit tests, SAST, secret scan',
          detail: 'Minutes of signal while context is fresh.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'PR-time checks are the heart of shift-left: cheap, frequent, and owned by the author.',
          nextStepId: 'build',
        },
        {
          id: 'full-prod-probe',
          label: 'Full production DAST against live customers',
          detail: 'Test like prod immediately.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'DAST needs a running app—and production is the wrong first place to discover breakage.',
          nextStepId: 'build',
        },
        {
          id: 'manual-only',
          label: 'Nothing automated—wait for a weekly security review',
          detail: 'Keep the pipeline “clean.”',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Without commit-stage automation, security is a meeting, not a system.',
          nextStepId: 'build',
        },
      ],
    },
    {
      id: 'build',
      title: 'Build Produces an Artifact',
      narrative:
        'CI compiles the service and builds a container image. Platform wants one rule: what you test is what you ship.',
      prompt: 'Which statement matches healthy artifact flow?',
      kind: 'choice',
      pipelineHint: ['Build', 'Registry', 'Promote'],
      conceptIds: ['artifact', 'cicd', 'container-scan'],
      choices: [
        {
          id: 'immutable-promote',
          label: 'Build once, scan the image, promote the same digest through envs',
          detail: 'No rebuild-for-prod.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Immutable promotion stops “works in staging” rebuild drift and keeps provenance intact.',
          nextStepId: 'promote',
        },
        {
          id: 'rebuild-prod',
          label: 'Rebuild from main with slightly different flags for production',
          detail: 'Optimize the prod binary.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'A new build is a new artifact—you invalidated the tests you already ran.',
          nextStepId: 'promote',
        },
        {
          id: 'skip-scan',
          label: 'Skip image scan; the app language SCA already ran',
          detail: 'Save pipeline minutes.',
          consequence: 'mixed',
          scoreDelta: 1,
          feedback:
            'Language SCA helps, but base OS packages live in the image layers too.',
          nextStepId: 'promote',
        },
      ],
    },
    {
      id: 'promote',
      title: 'Promotion Gates',
      narrative:
        'Staging looks green. Prod promote is the last automated decision before real users.',
      prompt: 'What should a prod promotion gate typically enforce?',
      kind: 'choice',
      conceptIds: ['policy-gate', 'continuous-delivery', 'canary'],
      choices: [
        {
          id: 'policy-plus-canary',
          label: 'Policy checks passed + controlled rollout (canary/blue-green)',
          detail: 'Gates plus limited blast radius.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Delivery safety is policy (should we?) plus release technique (how far, how fast?).',
        },
        {
          id: 'calendar',
          label: 'Only that it is Tuesday and marketing approved the blog post',
          detail: 'Business timing first.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Calendars are not controls. Risk does not care what day you ship.',
        },
        {
          id: 'hope',
          label: 'Developer clicked Deploy—no further checks',
          detail: 'Trust the team.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Human deploy buttons without gates recreate the old “works on my machine” world.',
        },
      ],
    },
  ],
  debrief: {
    summary:
      'A pipeline is a conveyor of trust: fast checks early, an immutable artifact in the middle, and policy-backed promotion at the end.',
    whyItMatters:
      'If you cannot explain which stage catches which class of failure, you also cannot explain your security posture.',
    takeaways: [
      'Commit/PR stages own fast security feedback (SAST, secrets, unit tests).',
      'Build once and promote the same artifact digest.',
      'Prod promote pairs policy gates with limited-blast-radius release patterns.',
    ],
    relatedConcepts: [
      'cicd',
      'continuous-integration',
      'continuous-delivery',
      'artifact',
      'policy-gate',
      'canary',
      'shift-left',
    ],
  },
}
