import type { Scenario } from '../types'

export const whatIsDevSecOpsScenario: Scenario = {
  id: 'what-is-devsecops-simple',
  order: 5,
  track: 'fundamentals',
  level: 'starter',
  title: 'What Is DevSecOps (Simply)?',
  shortTitle: 'DevSecOps 101',
  duration: '6 min',
  difficulty: 'Starter',
  blurb:
    'Absolute beginner: why “ship fast” and “don’t get breached” must share the same workflow—not a blame meeting later.',
  objectives: [
    'Define DevSecOps without alphabet soup',
    'Prefer early cheap fixes over late expensive ones',
    'Know what to learn next after the basics',
  ],
  themes: ['Basics', 'Culture'],
  accent: '#0F3D3E',
  steps: [
    {
      id: 'def',
      title: 'Three Words, One Team Sport',
      narrative:
        'Dev = build the app. Ops = run the app. Sec = protect the app and its data. DevSecOps means those concerns share one delivery process instead of tossing work over walls.',
      prompt: 'Which captures it?',
      kind: 'choice',
      conceptIds: ['devsecops', 'shift-left'],
      choices: [
        {
          id: 'together',
          label: 'Make security part of how you build and ship—not a surprise inspection after launch',
          detail: 'Shared workflow.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'That is the cultural core. Tools help; ownership and timing matter more.',
          nextStepId: 'timing',
        },
        {
          id: 'rename',
          label: 'Rename the security team so executives feel modern',
          detail: 'Branding only.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'A rename without process change is theater.',
          nextStepId: 'timing',
        },
        {
          id: 'block-all',
          label: 'Stop all shipping forever so nothing bad can happen',
          detail: 'Freeze the business.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Unshipped software can still be “safe”—and useless. DevSecOps aims for safe speed.',
          nextStepId: 'timing',
        },
      ],
    },
    {
      id: 'timing',
      title: 'Cheaper Earlier',
      narrative:
        'Finding a mistake while writing code is like catching a typo in a draft. Finding it in production is like recalling a printed book—and maybe paying for a breach investigation.',
      prompt: 'What should a beginner optimize for?',
      kind: 'choice',
      conceptIds: ['shift-left', 'vulnerability-basics', 'remediation'],
      choices: [
        {
          id: 'earlier',
          label: 'Catch and fix issues as early as practical—often in the pipeline before deploy',
          detail: 'Shift left in plain words.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Yes. That is why you will next learn scanners and gates—after containers and pipelines make sense.',
          nextStepId: 'next',
        },
        {
          id: 'only-prod',
          label: 'Only look for problems after customers report them',
          detail: 'Reactive.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Customers and attackers should not be your primary QA.',
          nextStepId: 'next',
        },
        {
          id: 'ignore-cost',
          label: 'Timing does not matter; all bugs cost the same',
          detail: 'Flat cost myth.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Production incidents cost time, trust, and sometimes regulatory pain.',
          nextStepId: 'next',
        },
      ],
    },
    {
      id: 'next',
      title: 'What You Learn Next',
      narrative:
        'You now have the starter map: apps deploy through pipelines; containers package apps; AWS is rented cloud you must configure; DevSecOps builds safety into shipping. Next lessons add tools (scanners, secrets, gates) on top of that map.',
      prompt: 'Best next step in this app?',
      kind: 'choice',
      conceptIds: ['container', 'cicd', 'devsecops'],
      choices: [
        {
          id: 'builder-track',
          label: 'Continue Fundamentals “builder” drills: how pipelines, scanners, secrets, and gates work',
          detail: 'Layer skills in order.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Perfect path. Range drills come after those building blocks—or you will drown in acronyms.',
        },
        {
          id: 'jump-advanced',
          label: 'Jump straight to supply-chain incident response and IRSA deep cuts',
          detail: 'Skip ahead.',
          consequence: 'mixed',
          scoreDelta: 1,
          feedback:
            'You can peek, but expect confusion. Foundations first save time overall.',
        },
        {
          id: 'done',
          label: 'Stop learning—the glossary alone makes you production-ready',
          detail: 'Reading ≠ practice.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Definitions help; decisions under pressure are the skill. Keep drilling.',
        },
      ],
    },
  ],
  debrief: {
    summary:
      'DevSecOps is building and running software with security included in the workflow—especially earlier, where fixes are cheaper.',
    whyItMatters:
      'Without this framing, every tool lesson feels like random product marketing.',
    takeaways: [
      'Dev + Sec + Ops share one delivery process.',
      'Earlier fixes beat late incidents.',
      'Next: builder fundamentals (pipeline details, scanners, secrets, gates), then Range drills.',
    ],
    relatedConcepts: ['devsecops', 'shift-left', 'cicd', 'container', 'vulnerability-basics'],
  },
}
