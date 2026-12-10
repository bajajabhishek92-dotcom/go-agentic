import type { Scenario } from '../types'

export const whatIsAwsBasicsScenario: Scenario = {
  id: 'what-is-aws-basics',
  order: 4,
  track: 'fundamentals',
  level: 'starter',
  title: 'What Is AWS (Really)?',
  shortTitle: 'AWS Basics',
  duration: '7 min',
  difficulty: 'Starter',
  blurb:
    'Absolute beginner: cloud rental, AWS accounts, and why “the cloud” still needs locks on doors you configure.',
  objectives: [
    'Explain cloud as rented computers/storage/network',
    'Know what an AWS account is for',
    'Reject “AWS means automatically secure”',
  ],
  themes: ['Basics', 'AWS'],
  accent: '#B45309',
  steps: [
    {
      id: 'rental',
      title: 'Renting Instead of Building a Data Center',
      narrative:
        'Amazon Web Services (AWS) lets companies rent computing power, storage, and networking over the internet—more like utility electricity than buying a power plant.',
      prompt: 'Closest description?',
      kind: 'choice',
      conceptIds: ['cloud', 'aws-account-basics'],
      choices: [
        {
          id: 'rent',
          label: 'A cloud provider where you create and pay for services (compute, storage, network) in an account',
          detail: 'On-demand infrastructure.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Yes. You still choose settings—and bad settings are still your problem.',
          nextStepId: 'account',
        },
        {
          id: 'bookstore',
          label: 'Only the website that sells books and doorbell cameras',
          detail: 'Consumer Amazon.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Related company brand, different product. AWS is the cloud infrastructure business.',
          nextStepId: 'account',
        },
        {
          id: 'antivirus',
          label: 'A free antivirus that makes every company unhackable',
          detail: 'Magic shield.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'AWS provides building blocks. Secure configuration is still on you.',
          nextStepId: 'account',
        },
      ],
    },
    {
      id: 'account',
      title: 'Your AWS Account',
      narrative:
        'An AWS account is your workspace and bill. Inside it you create things like storage buckets, servers, and permission roles. Regions are geographic areas where those things can live.',
      prompt: 'Why do beginners care about “account” and “region”?',
      kind: 'choice',
      conceptIds: ['aws-account-basics', 'region-az', 'aws-iam'],
      choices: [
        {
          id: 'scope',
          label: 'Because permissions, data location, and billing are scoped there—and mistakes stay in that scope (or spill if misconfigured)',
          detail: 'Boundaries matter.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Good. Later IAM lessons are about who is allowed to do what inside accounts.',
          nextStepId: 'shared',
        },
        {
          id: 'decoration',
          label: 'They are decorative labels with no practical effect',
          detail: 'Ignore them.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Wrong account access or wrong region choices have very practical outage and compliance effects.',
          nextStepId: 'shared',
        },
        {
          id: 'one-global-pc',
          label: 'AWS is one shared laptop under a desk in Seattle that everyone takes turns using',
          detail: 'Single machine myth.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'AWS is many data centers worldwide. Accounts isolate customers’ resources and billing.',
          nextStepId: 'shared',
        },
      ],
    },
    {
      id: 'shared',
      title: 'The Honest Security Split',
      narrative:
        'AWS keeps the underlying buildings, power, and hardware safer than most companies could alone. You still decide who can read your files, whether storage is public, and which doors (network rules) are open.',
      prompt: 'Beginner-safe takeaway?',
      kind: 'choice',
      conceptIds: ['aws-shared-responsibility', 'aws-s3', 'vulnerability-basics'],
      choices: [
        {
          id: 'both',
          label: 'AWS secures the cloud platform; you must secure your accounts, identities, data, and configurations',
          detail: 'Shared responsibility.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Memorize this early. It prevents the #1 beginner myth: “we moved to AWS, so we are secure.”',
        },
        {
          id: 'aws-only',
          label: 'Once you create an account, AWS guarantees no breaches are possible',
          detail: 'Outsource all risk.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Breaches from public buckets and stolen keys happen on AWS constantly—those are config/identity failures.',
        },
        {
          id: 'you-only-hardware',
          label: 'You must personally patch AWS hardware in the data center each week',
          detail: 'Customer hardware duty.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Hardware of the cloud is AWS’s side. Your side is identity, apps, and settings.',
        },
      ],
    },
  ],
  debrief: {
    summary:
      'AWS is rented cloud building blocks inside accounts and regions. It is powerful—and your configurations decide whether that power is locked down or left open.',
    whyItMatters:
      'Every AWS product name you meet later (IAM, S3, GuardDuty) is just a tool for identity, data, compute, or detection inside that model.',
    takeaways: [
      'Cloud ≈ rent compute/storage/network.',
      'Account + region are real boundaries for access and data.',
      'AWS secures the platform; you secure your use of it.',
    ],
    relatedConcepts: [
      'cloud',
      'aws-account-basics',
      'region-az',
      'aws-shared-responsibility',
      'aws-iam',
      'aws-s3',
    ],
  },
}
