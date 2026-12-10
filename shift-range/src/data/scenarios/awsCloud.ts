import type { Scenario } from '../types'

export const awsCloudScenario: Scenario = {
  id: 'how-aws-controls-fit',
  order: 105,
  track: 'fundamentals',
  level: 'builder',
  title: 'How AWS Controls Fit',
  shortTitle: 'AWS Cloud',
  duration: '9 min',
  difficulty: 'Intro',
  blurb:
    'Map Amazon cloud keywords—IAM, S3, GuardDuty, KMS, ECR—to the jobs they actually do in a secure delivery path.',
  objectives: [
    'Apply the shared responsibility model correctly',
    'Choose IAM roles/STS over static keys',
    'Match AWS services to prevent, detect, and respond jobs',
  ],
  themes: ['AWS', 'IAM', 'Detection'],
  accent: '#B45309',
  steps: [
    {
      id: 'shared',
      title: 'Whose Job Is Encryption?',
      narrative:
        'A stakeholder says: “We are on AWS, so our S3 data is automatically safe.” Your security champion disagrees.',
      prompt: 'What does the shared responsibility model say here?',
      kind: 'choice',
      conceptIds: ['aws-shared-responsibility', 'aws-s3', 'aws-kms'],
      choices: [
        {
          id: 'customer-config',
          label: 'AWS secures the service; you must configure access, encryption, and public exposure',
          detail: 'Shared model, not “AWS handles everything.”',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Correct. Bucket policies, Block Public Access, KMS key policy, and IAM are on you.',
          nextStepId: 'identity',
        },
        {
          id: 'aws-does-all',
          label: 'AWS encrypts and locks every bucket by default forever—no customer action needed',
          detail: 'Full outsourcing.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Defaults help, but misconfigured policies still create public or cross-account exposure.',
          nextStepId: 'identity',
        },
        {
          id: 'only-waf',
          label: 'Only AWS WAF matters for S3 data security',
          detail: 'Edge filtering focus.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'WAF protects web entry points; S3 object access is primarily IAM + bucket policy + encryption.',
          nextStepId: 'identity',
        },
      ],
    },
    {
      id: 'identity',
      title: 'CI Needs to Push an Image',
      narrative:
        'GitHub Actions must push to Amazon ECR and deploy to EKS. Someone proposes storing an AKIA… access key in repo secrets for five years.',
      prompt: 'Best AWS identity pattern?',
      kind: 'choice',
      conceptIds: ['aws-iam-role', 'aws-sts', 'aws-ecr', 'oidc', 'aws-irsa'],
      choices: [
        {
          id: 'oidc-role',
          label: 'OIDC from CI → IAM role via STS; pods use IRSA for runtime AWS calls',
          detail: 'Short-lived federation end to end.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'This is the modern AWS DevSecOps path: no standing keys in git, least privilege per workload.',
          nextStepId: 'detect',
        },
        {
          id: 'root-keys',
          label: 'Use the account root access keys in CI for simplicity',
          detail: 'One identity to rule them all.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Root keys in CI is a career-limiting move. Never.',
          nextStepId: 'detect',
        },
        {
          id: 'node-role-everything',
          label: 'Give the EKS node instance role AdminAccess for all pods',
          detail: 'Convenient for developers.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'That collapses isolation—any pod can inherit admin. Prefer IRSA per service account.',
          nextStepId: 'detect',
        },
      ],
    },
    {
      id: 'detect',
      title: 'Something Weird Happened',
      narrative:
        'An access key (legacy) is used from an unexpected country. You also want ongoing CVE visibility on images in ECR.',
      prompt: 'Which pairing fits prevent/detect in AWS?',
      kind: 'configure',
      conceptIds: ['aws-guardduty', 'aws-inspector', 'aws-cloudtrail', 'aws-security-hub'],
      choices: [
        {
          id: 'gd-inspector',
          label: 'GuardDuty for credential/threat findings + Inspector for ECR/EC2/Lambda CVEs',
          detail: 'Detect misuse and vulns; CloudTrail feeds the story.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Strong split: GuardDuty watches behavior; Inspector watches vulnerability posture; Security Hub can aggregate.',
          nextStepId: 'network',
        },
        {
          id: 'macie-only',
          label: 'Macie alone will catch stolen keys and image CVEs',
          detail: 'One tool.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Macie finds sensitive data in S3—it is not your credential-threat or image-CVE engine.',
          nextStepId: 'network',
        },
        {
          id: 'disable-trail',
          label: 'Disable CloudTrail to save money during the incident',
          detail: 'Cost control.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Turning off your flight recorder mid-incident destroys forensics.',
          nextStepId: 'network',
        },
      ],
    },
    {
      id: 'network',
      title: 'Open to the World?',
      narrative:
        'A Terraform change opens security group ingress 0.0.0.0/0 on port 22 “for debugging,” and an SCP could have blocked it org-wide.',
      prompt: 'Right control stack?',
      kind: 'choice',
      conceptIds: ['aws-security-group', 'aws-scp', 'iac', 'aws-config'],
      choices: [
        {
          id: 'deny-plus-iac',
          label: 'Fail the IaC gate on world-open SSH + use SCPs/Config for org baselines',
          detail: 'Pipeline + org guardrails.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Defense in depth: catch it in Terraform PR, and still enforce with Organizations SCPs / Config rules.',
        },
        {
          id: 'sg-fine',
          label: 'Security groups are private by nature—0.0.0.0/0 is always safe',
          detail: 'Trust the default mental model.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            '0.0.0.0/0 means the world. That is the opposite of private.',
        },
        {
          id: 'waf-ssh',
          label: 'Put AWS WAF in front of SSH and ship',
          detail: 'Edge protection.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'WAF is for HTTP(S) applications, not a substitute for locking down SSH security groups.',
        },
      ],
    },
  ],
  debrief: {
    summary:
      'Amazon cloud security is a vocabulary of controls: IAM/STS for identity, S3/KMS for data, SG/VPC for network, GuardDuty/Inspector/CloudTrail for detect, SCPs/Config for guardrails.',
    whyItMatters:
      'DevSecOps on AWS fails when teams memorize product names but mis-assign responsibility and privilege.',
    takeaways: [
      'Shared responsibility: you own identity, data classification, and configuration.',
      'Prefer OIDC → IAM roles and IRSA over long-lived access keys.',
      'Pair prevention (IaC gates, SCPs) with detection (GuardDuty, Inspector, CloudTrail).',
    ],
    relatedConcepts: [
      'aws-shared-responsibility',
      'aws-iam',
      'aws-iam-role',
      'aws-sts',
      'aws-s3',
      'aws-kms',
      'aws-guardduty',
      'aws-inspector',
      'aws-ecr',
      'aws-irsa',
      'aws-security-group',
      'aws-scp',
    ],
  },
}
