import type { Scenario } from '../types'

export const whatIsAppDeployScenario: Scenario = {
  id: 'what-is-app-and-deploy',
  order: 2,
  track: 'fundamentals',
  level: 'starter',
  title: 'What Is an App & a Deploy?',
  shortTitle: 'App & Deploy',
  duration: '6 min',
  difficulty: 'Starter',
  blurb:
    'Absolute beginner: from “code on a laptop” to “users can open it”—repo, server, and deploy in plain English.',
  objectives: [
    'Name repo, server, and deploy without jargon panic',
    'See why deploy is the moment customer risk starts',
    'Connect code changes to running software',
  ],
  themes: ['Basics', 'Delivery'],
  accent: '#1D4E89',
  steps: [
    {
      id: 'repo',
      title: 'Where the Code Lives',
      narrative:
        'You join a team. They say “check the repo.” They mean the shared project history—usually on GitHub—where every saved change (commit) is stored.',
      prompt: 'What is the repo mainly for?',
      kind: 'choice',
      conceptIds: ['code-repo', 'commit-pr', 'application'],
      choices: [
        {
          id: 'shared-code',
          label: 'Holding the app’s source code and change history so the team builds from the same place',
          detail: 'Shared source of truth.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Yes. Later, security tools watch the repo for secrets and unsafe code patterns.',
          nextStepId: 'server',
        },
        {
          id: 'customer-db',
          label: 'Storing customer passwords for the live website',
          detail: 'Production database.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'That would be a database/secret store problem—not what a code repo is for.',
          nextStepId: 'server',
        },
        {
          id: 'chat',
          label: 'A group chat where people only send memes',
          detail: 'Social.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Funny, but no—the repo is the code workshop, not Slack.',
          nextStepId: 'server',
        },
      ],
    },
    {
      id: 'server',
      title: 'Where It Runs',
      narrative:
        'Code in a repo does nothing for users until it runs somewhere. That “somewhere” is a server—or a cloud service acting like one.',
      prompt: 'Which is closest?',
      kind: 'choice',
      conceptIds: ['server', 'cloud', 'application'],
      choices: [
        {
          id: 'computer-answers',
          label: 'A computer (or cloud service) that runs the app and answers user requests',
          detail: 'Execution + network.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Right. Securing servers/cloud services means controlling access, updates, and what is allowed to run.',
          nextStepId: 'deploy',
        },
        {
          id: 'pdf',
          label: 'A PDF of the architecture diagram',
          detail: 'Documentation only.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Docs help humans; they do not serve the live app to customers.',
          nextStepId: 'deploy',
        },
        {
          id: 'keyboard',
          label: 'The physical keyboard on your desk',
          detail: 'Hardware peripheral.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Your keyboard writes code; a server runs it.',
          nextStepId: 'deploy',
        },
      ],
    },
    {
      id: 'deploy',
      title: 'The Moment It Goes Live',
      narrative:
        '“We deployed” means the team took a built version of the app and put it where users can reach it. Before deploy, bugs are embarrassing. After deploy, bugs can hurt customers.',
      prompt: 'Why do security checks care so much about deploy?',
      kind: 'choice',
      conceptIds: ['deploy', 'vulnerability-basics'],
      choices: [
        {
          id: 'risk-real',
          label: 'Because that is when weaknesses can be exposed to real users and attackers on the internet',
          detail: 'Blast radius becomes real.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Exactly. DevSecOps tries to catch problems *before* this moment—and watch carefully after.',
        },
        {
          id: 'deploy-cosmetic',
          label: 'Deploy only changes the logo font; security is unrelated',
          detail: 'Cosmetic release.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Deploy can ship anything—including vulnerable code or open cloud settings.',
        },
        {
          id: 'deploy-undoes-security',
          label: 'Deploy automatically deletes all security tools',
          detail: 'Tools vanish.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'No—good teams keep security checks in the path *to* deploy.',
        },
      ],
    },
  ],
  debrief: {
    summary:
      'Repo holds code; servers/cloud run it; deploy is the handoff to the real world where user impact and attacker interest begin.',
    whyItMatters:
      'Every fancy DevSecOps acronym is just trying to make that handoff safer and repeatable.',
    takeaways: [
      'Repo = shared code + history.',
      'Server/cloud = where the app runs.',
      'Deploy = putting a build where users can reach it—and where risk gets real.',
    ],
    relatedConcepts: ['application', 'code-repo', 'commit-pr', 'server', 'deploy', 'cloud'],
  },
}
