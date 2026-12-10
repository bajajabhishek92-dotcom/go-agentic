import type { Scenario } from '../types'

export const whatIsPipelineScenario: Scenario = {
  id: 'what-is-a-pipeline',
  order: 3,
  track: 'fundamentals',
  level: 'starter',
  title: 'What Is a Pipeline?',
  shortTitle: 'Pipeline Basics',
  duration: '7 min',
  difficulty: 'Starter',
  blurb:
    'Absolute beginner: a CI/CD pipeline as an assembly line—from “I saved code” to “it might go live.”',
  objectives: [
    'Describe a pipeline as an automated checklist',
    'Order basic stages without buzzword soup',
    'See why security wants a seat on that line',
  ],
  themes: ['Basics', 'CI/CD'],
  accent: '#3F6212',
  steps: [
    {
      id: 'assembly',
      title: 'Assembly Line for Software',
      narrative:
        'Instead of one hero building and copying files by hand at midnight, a pipeline is an automated assembly line: when you propose a code change, machines run steps in order.',
      prompt: 'What is a pipeline mainly doing?',
      kind: 'choice',
      pipelineHint: ['Change', 'Check', 'Build', 'Test', 'Deploy?'],
      conceptIds: ['cicd', 'commit-pr', 'continuous-integration'],
      choices: [
        {
          id: 'auto-steps',
          label: 'Running a repeatable sequence of checks and builds whenever code changes',
          detail: 'Automation + consistency.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Yes. Humans still decide policy; the pipeline enforces the boring, important steps every time.',
          nextStepId: 'order',
        },
        {
          id: 'oil',
          label: 'A physical oil pipeline under the ocean',
          detail: 'Infrastructure metaphor taken literally.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Same metaphor word—different meaning. Here it is software automation.',
          nextStepId: 'order',
        },
        {
          id: 'only-email',
          label: 'Emailing the CEO each time someone edits a file',
          detail: 'Manual notification.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Communication helps, but a pipeline actually *runs checks and builds*.',
          nextStepId: 'order',
        },
      ],
    },
    {
      id: 'order',
      title: 'Rough Order of Operations',
      narrative:
        'A simple happy path looks like: change proposed → automated checks → build a package → test → maybe deploy. Security wants checks early so you do not discover a disaster only after customers see it.',
      prompt: 'Which order is most sensible?',
      kind: 'choice',
      pipelineHint: ['PR', 'Checks', 'Build', 'Test', 'Deploy'],
      conceptIds: ['cicd', 'shift-left', 'deploy'],
      choices: [
        {
          id: 'check-then-deploy',
          label: 'Check/build/test first, deploy only if those pass',
          detail: 'Earn the right to go live.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'That is the core idea behind CI/CD with gates—including security gates.',
          nextStepId: 'why-sec',
        },
        {
          id: 'deploy-first',
          label: 'Deploy to customers first, then run tests if anyone complains',
          detail: 'Move fast.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'That makes customers your test environment—and attackers your security reviewers.',
          nextStepId: 'why-sec',
        },
        {
          id: 'skip-build',
          label: 'Never build anything; production edits files directly on the live server',
          detail: 'Hotfix forever.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Direct prod edits are how “nobody knows what is running” incidents begin.',
          nextStepId: 'why-sec',
        },
      ],
    },
    {
      id: 'why-sec',
      title: 'Why Security Rides Along',
      narrative:
        'If security is only a meeting after launch, problems are expensive. If security checks are steps on the pipeline, issues show up while the author still remembers the change.',
      prompt: 'Best beginner framing of DevSecOps here?',
      kind: 'choice',
      conceptIds: ['devsecops', 'shift-left', 'policy-gate'],
      choices: [
        {
          id: 'built-in',
          label: 'Build security checks into the same assembly line that builds and ships the app',
          detail: 'Shared ownership + automation.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'That is DevSecOps in one sentence—security as part of delivery, not a surprise inspection booth at the end.',
        },
        {
          id: 'sec-only-hire',
          label: 'Hire one security person to manually click every website on Earth each Friday',
          detail: 'Heroic manual QA.',
          consequence: 'mixed',
          scoreDelta: 1,
          feedback:
            'Humans matter, but they do not scale like automated pipeline checks.',
        },
        {
          id: 'ignore',
          label: 'Ignore security until after a breach hits the news',
          detail: 'Reactive only.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'That is the expensive timeline DevSecOps tries to avoid.',
        },
      ],
    },
  ],
  debrief: {
    summary:
      'A pipeline is an automated assembly line for code changes. Sensible lines check and build before deploy—and DevSecOps adds security onto that same line.',
    whyItMatters:
      'When someone says “fail the pipeline,” they mean “do not promote this change until the automated checklist passes.”',
    takeaways: [
      'Pipeline = repeatable automated steps on each change.',
      'Check/build/test before deploy.',
      'DevSecOps = security steps on that line, early enough to be useful.',
    ],
    relatedConcepts: ['cicd', 'continuous-integration', 'continuous-delivery', 'deploy', 'devsecops', 'shift-left'],
  },
}
