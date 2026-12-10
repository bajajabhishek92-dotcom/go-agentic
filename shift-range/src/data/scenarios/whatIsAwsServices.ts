import type { Scenario } from '../types'

export const whatIsAwsServicesScenario: Scenario = {
  id: 'what-are-ec2-lambda',
  order: 5,
  track: 'fundamentals',
  level: 'starter',
  title: 'What Are EC2, Lambda & Friends?',
  shortTitle: 'EC2 & Lambda',
  duration: '8 min',
  difficulty: 'Starter',
  blurb:
    'Absolute beginner: match everyday jobs to AWS building blocks—EC2, Lambda, S3, RDS, and more—without acronym panic.',
  objectives: [
    'Explain EC2 as a rented virtual computer',
    'Explain Lambda as “run code when an event happens”',
    'Map storage (S3) and databases (RDS) in plain language',
  ],
  themes: ['Basics', 'AWS'],
  accent: '#B45309',
  steps: [
    {
      id: 'ec2',
      title: 'Need a Computer in the Cloud?',
      narrative:
        'Your team wants a Linux machine online 24/7 to run a website the old-fashioned way—install packages, keep it running, patch it. In AWS that rented virtual computer is usually called EC2 (Elastic Compute Cloud). People sometimes mistype it as “E3.”',
      prompt: 'What is EC2?',
      kind: 'choice',
      conceptIds: ['ec2-basics', 'server', 'virtual-machine', 'cloud'],
      choices: [
        {
          id: 'vm-rent',
          label: 'A rented virtual computer (VM) in AWS that you manage like a server',
          detail: 'Always-on compute you configure.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Yes. EC2 ≈ “server rental.” You still choose the OS image, size, and who can network to it.',
          nextStepId: 'lambda',
        },
        {
          id: 'ec2-storage-only',
          label: 'Only a folder for storing holiday photos',
          detail: 'Storage product.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'That sounds more like S3. EC2 is compute—a computer that runs software.',
          nextStepId: 'lambda',
        },
        {
          id: 'ec2-email',
          label: 'Amazon’s consumer email app',
          detail: 'Wrong product family.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Different Amazon products. EC2 is cloud compute for builders.',
          nextStepId: 'lambda',
        },
      ],
    },
    {
      id: 'lambda',
      title: 'Need Code to Run When Something Happens?',
      narrative:
        'Maybe you only need a short function: “when a file lands in storage, resize the image.” You do not want to babysit a whole server. That pattern is Lambda—serverless functions.',
      prompt: 'What is Lambda best described as?',
      kind: 'choice',
      conceptIds: ['lambda-basics', 'application'],
      choices: [
        {
          id: 'event-code',
          label: 'A service that runs your code when an event happens, without you managing a full always-on server',
          detail: 'Functions as a service.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Exactly. “Serverless” means you do not manage the server OS—not that security disappears.',
          nextStepId: 'storage-db',
        },
        {
          id: 'lambda-greek',
          label: 'A Greek letter with no cloud meaning',
          detail: 'Ignore it.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'In AWS docs, Lambda is a major compute service—worth knowing early.',
          nextStepId: 'storage-db',
        },
        {
          id: 'lambda-equals-ec2',
          label: 'Exactly the same thing as EC2, just renamed for marketing',
          detail: 'Identical products.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Both run code, but the model differs: EC2 is a long-lived VM; Lambda is event-driven functions.',
          nextStepId: 'storage-db',
        },
      ],
    },
    {
      id: 'storage-db',
      title: 'Files vs Databases',
      narrative:
        'Apps need places to keep data. S3 is like durable online file cabinets (objects/files). RDS is a managed database (tables, queries) where AWS helps run the database engine for you.',
      prompt: 'Pick the matching pair.',
      kind: 'choice',
      conceptIds: ['s3-basics', 'rds-basics', 'aws-s3'],
      choices: [
        {
          id: 's3-rds',
          label: 'S3 ≈ file/object storage; RDS ≈ managed database',
          detail: 'Different kinds of data homes.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Great. Beginners often put everything in one bucket or leave a database open to the world—both are risky.',
          nextStepId: 'glue',
        },
        {
          id: 'swapped',
          label: 'S3 is only for passwords; RDS is only for cat pictures',
          detail: 'Swapped nonsense.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Either can be misused, but that is not their designed jobs.',
          nextStepId: 'glue',
        },
        {
          id: 'same-storage',
          label: 'S3 and RDS are identical—pick either name at random',
          detail: 'No difference.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Files/objects vs relational databases are different tools with different security knobs.',
          nextStepId: 'glue',
        },
      ],
    },
    {
      id: 'glue',
      title: 'How Pieces Connect',
      narrative:
        'A common beginner architecture: users hit an API Gateway (front door) → Lambda or containers do work → S3/RDS store data → CloudWatch shows logs/metrics. EC2 can still host “traditional” servers when you need them.',
      prompt: 'Which statement is healthiest for a newcomer?',
      kind: 'choice',
      conceptIds: ['api-gateway-basics', 'cloudwatch-basics', 'ecs-basics', 'elb-basics'],
      choices: [
        {
          id: 'map-jobs',
          label: 'Learn each service by the job it does (compute, storage, front door, logs)—then learn security knobs',
          detail: 'Jobs first, jargon second.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'That is the right order. Next builder drills teach IAM locks and detection on top of these blocks.',
        },
        {
          id: 'memorize-all',
          label: 'Memorize every AWS product name before running anything',
          detail: 'Encyclopedia first.',
          consequence: 'mixed',
          scoreDelta: 1,
          feedback:
            'AWS has hundreds of services. Start with the handful you actually use.',
        },
        {
          id: 'public-everything',
          label: 'Make every EC2, Lambda, and database public so testing is easier',
          detail: 'Open by default.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Convenience for you is convenience for attackers. Private by default.',
        },
      ],
    },
  ],
  debrief: {
    summary:
      'EC2 is a rented virtual server. Lambda runs code on events without you managing that server. S3 stores files/objects; RDS is a managed database. API Gateway is a front door; CloudWatch is eyes/logs.',
    whyItMatters:
      'DevSecOps conversations assume these nouns. Without them, “secure the Lambda role” or “scan the EC2 image” sounds like noise.',
    takeaways: [
      'EC2 = virtual computer you manage.',
      'Lambda = run functions on events (serverless compute).',
      'S3 = object/files; RDS = managed database; Gateway/CloudWatch connect and observe.',
    ],
    relatedConcepts: [
      'ec2-basics',
      'lambda-basics',
      's3-basics',
      'rds-basics',
      'api-gateway-basics',
      'cloudwatch-basics',
      'ecs-basics',
      'elb-basics',
      'aws-lambda',
      'aws-ecr',
    ],
  },
}
