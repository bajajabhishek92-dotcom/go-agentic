import type { Scenario } from '../types'

export const supplyChainScenario: Scenario = {
  id: 'supply-chain-runtime',
  order: 5,
  track: 'range',
  level: 'operator',
  title: 'Supply Chain & Runtime',
  shortTitle: 'Supply Chain',
  duration: '11 min',
  difficulty: 'Advanced',
  blurb:
    'A popular package publishes a malicious version. Trace build provenance, stop the bleed, and practice runtime response.',
  objectives: [
    'Recognize dependency confusion / typosquat patterns',
    'Use provenance and lockfiles as controls',
    'Coordinate prevent + detect when prevention fails',
  ],
  themes: ['Supply Chain', 'Runtime', 'SCA'],
  accent: '#9A3412',
  steps: [
    {
      id: 'signal',
      title: 'Strange Publish',
      narrative:
        'Your SCA feed flags that lodash-helper-utils@9.9.9 appeared 18 minutes ago from a new maintainer email. Two services installed it via a floating ^ range overnight.',
      prompt: 'Immediate action?',
      kind: 'choice',
      conceptIds: ['supply-chain', 'sca'],
      choices: [
        {
          id: 'pin-block',
          label: 'Block the version in the registry proxy, pin lockfiles, rotate CI tokens',
          detail: 'Assume compromise until proven otherwise.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Treat unexpected maintainer + odd version jumps as hostile. Contain the install path first.',
          nextStepId: 'build',
        },
        {
          id: 'wait-advisory',
          label: 'Wait for an official advisory before doing anything',
          detail: 'Avoid false alarms.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Supply-chain attacks win in the hours before advisories. Hesitation is attacker dwell time.',
          nextStepId: 'build',
        },
        {
          id: 'public-blame',
          label: 'Publicly accuse the maintainer on social media first',
          detail: 'Warn the industry.',
          consequence: 'mixed',
          scoreDelta: 1,
          feedback:
            'Coordination matters, but your first duty is containing your own blast radius with facts.',
          nextStepId: 'build',
        },
      ],
    },
    {
      id: 'build',
      title: 'What Did CI Trust?',
      narrative:
        'Artifacts show a mutated postinstall script that exfiltrated the cloud OIDC token from the runner. Builds were not signed; attestations were “on the roadmap.”',
      prompt: 'Which control would have reduced this most?',
      kind: 'configure',
      conceptIds: ['supply-chain', 'cicd', 'policy-gate'],
      choices: [
        {
          id: 'lock-attest',
          label: 'Lockfiles + ignore-scripts in CI + provenance attestations on release',
          detail: 'Reduce executable install surface; prove what you shipped.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Defense in depth: less script execution, deterministic deps, and verifiable artifacts.',
          nextStepId: 'runtime',
        },
        {
          id: 'latest-always',
          label: 'Always install @latest so you get patches faster',
          detail: 'Stay current automatically.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            '@latest maximizes exposure to brand-new malicious publishes.',
          nextStepId: 'runtime',
        },
        {
          id: 'disable-sca',
          label: 'Disable SCA to speed builds during incident response',
          detail: 'Unblock the pipeline.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Turning off your headlights in a fog is not incident response.',
          nextStepId: 'runtime',
        },
      ],
    },
    {
      id: 'runtime',
      title: 'Runtime Still Blips',
      narrative:
        'Even after pinning, one canary pod shows unexpected egress to an unfamiliar IP and a new reverse shell process. Prevention missed a host that had not redeployed.',
      prompt: 'Response play?',
      kind: 'choice',
      conceptIds: ['runtime', 'remediation'],
      choices: [
        {
          id: 'isolate-redeploy',
          label: 'Isolate the workload, capture forensics, redeploy clean immutable image, rotate secrets',
          detail: 'Standard IR loop.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Runtime detection earns its keep when shift-left controls are bypassed or lagged.',
          nextStepId: 'lessons',
        },
        {
          id: 'ssh-debug',
          label: 'SSH in and keep the malware running to observe',
          detail: 'Maximize learning.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Unless you are a trained IR team with isolation, you risk lateral movement and evidence loss.',
          nextStepId: 'lessons',
        },
        {
          id: 'only-alert',
          label: 'File a ticket and wait for the next sprint',
          detail: 'Process compliance.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Active reverse shells are incidents, not backlog polish.',
          nextStepId: 'lessons',
        },
      ],
    },
    {
      id: 'lessons',
      title: 'Board Slide',
      narrative:
        'Leadership asks whether “shifting left” failed because something reached runtime.',
      prompt: 'Best framing?',
      kind: 'choice',
      conceptIds: ['shift-left', 'runtime', 'supply-chain'],
      choices: [
        {
          id: 'defense-depth',
          label: 'Shift-left reduces likelihood; runtime detection handles residual and novel risk',
          detail: 'Layered controls, not a single silver bullet.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Exactly. DevSecOps is a loop—prevent, detect, respond—not a slogan.',
        },
        {
          id: 'shift-left-failed',
          label: 'Shift-left is useless if anything reaches prod',
          detail: 'Demand perfection upstream.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'That framing leads to magical thinking and underinvestment in detection.',
        },
        {
          id: 'runtime-only',
          label: 'Only runtime security matters; skip build controls',
          detail: 'Detect everything live.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Detection without prevention means constant firefighting at the worst moment.',
        },
      ],
    },
  ],
  debrief: {
    summary:
      'Supply-chain defense is lockfiles, minimized install scripts, provenance, rapid blocking—and runtime isolation when something still slips through.',
    whyItMatters:
      'One poisoned package can inherit your CI’s cloud identity. This is why pipeline trust is production trust.',
    takeaways: [
      'Strange publishes and floating ranges are incident triggers, not curiosities.',
      'Provenance and reduced script execution shrink blast radius.',
      'Runtime response is part of DevSecOps, not an admission that shift-left failed.',
    ],
    relatedConcepts: ['supply-chain', 'sca', 'cicd', 'policy-gate', 'runtime', 'shift-left'],
  },
}
