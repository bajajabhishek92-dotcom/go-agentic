import type { Scenario } from '../types'

export const whatIsContainerScenario: Scenario = {
  id: 'what-is-a-container',
  order: 1,
  track: 'fundamentals',
  level: 'starter',
  title: 'What Is a Container?',
  shortTitle: 'Containers',
  duration: '6 min',
  difficulty: 'Starter',
  blurb:
    'Absolute beginner: learn what a container is (and is not) using everyday analogies—before any scanning jargon.',
  objectives: [
    'Explain a container in plain language',
    'Tell image vs running container apart',
    'Contrast container vs virtual machine at a gut level',
  ],
  themes: ['Basics', 'Containers'],
  accent: '#0F766E',
  steps: [
    {
      id: 'analogy',
      title: 'The Lunchbox Idea',
      narrative:
        'Your teammate says: “We ship in containers.” You have never heard the word used for software. Think of packing a lunchbox: sandwich, napkin, and drink travel together so lunch works the same at the park or the office.',
      prompt: 'Which statement matches that idea for software?',
      kind: 'choice',
      conceptIds: ['container', 'application'],
      choices: [
        {
          id: 'bundle',
          label: 'A container packages the app with what it needs to run, so it behaves more consistently on different machines',
          detail: 'App + dependencies travel together.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Yes. The point is predictable packaging and isolation—not a magic security shield by itself.',
          nextStepId: 'image-vs-run',
        },
        {
          id: 'metal-box',
          label: 'A container is a physical metal box Amazon ships to your office',
          detail: 'Literal shipping.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Same word, different world. Here “container” means a software packaging unit.',
          nextStepId: 'image-vs-run',
        },
        {
          id: 'only-ui',
          label: 'A container is just the website’s button colors',
          detail: 'Front-end only.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'UI is part of an app, but containers are about how the app is packaged and run.',
          nextStepId: 'image-vs-run',
        },
      ],
    },
    {
      id: 'image-vs-run',
      title: 'Recipe vs Cooking',
      narrative:
        'People say “image” and “container” as if they are the same. A useful picture: the image is the recipe/frozen meal kit; the container is the meal you are actively eating.',
      prompt: 'Pick the accurate pair.',
      kind: 'choice',
      conceptIds: ['container', 'container-image'],
      choices: [
        {
          id: 'image-template',
          label: 'Image = blueprint/package; container = a running instance of that package',
          detail: 'Build once, run many.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Perfect. Security scanners usually inspect the image before you run lots of containers from it.',
          nextStepId: 'vs-vm',
        },
        {
          id: 'same-thing',
          label: 'Image and container are identical words for the same thing',
          detail: 'No difference.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Teams mix the words casually, but the distinction matters when someone says “scan the image.”',
          nextStepId: 'vs-vm',
        },
        {
          id: 'image-running',
          label: 'The image is what users click; the container is the GitHub website',
          detail: 'Product names.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Nope—both terms are about how *your* software is packaged and executed.',
          nextStepId: 'vs-vm',
        },
      ],
    },
    {
      id: 'vs-vm',
      title: 'Container vs Virtual Machine',
      narrative:
        'Someone asks if a container is “like a virtual machine.” A VM is closer to renting a whole apartment (its own OS). A container is closer to a locked room in a shared house (shares the building’s foundation/OS kernel).',
      prompt: 'Which is usually true?',
      kind: 'choice',
      conceptIds: ['container', 'virtual-machine'],
      choices: [
        {
          id: 'lighter',
          label: 'Containers are usually lighter/faster to start than VMs because they share more of the host OS',
          detail: 'Not a full guest OS each time.',
          consequence: 'strong',
          scoreDelta: 3,
          feedback:
            'Good mental model. Both can be secured—or left wide open—depending on configuration.',
        },
        {
          id: 'heavier',
          label: 'Containers are always heavier than VMs because they include five operating systems',
          detail: 'Bigger is safer.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Opposite of the usual design: containers aim to be slim packages around an app.',
        },
        {
          id: 'no-security',
          label: 'Containers cannot have security problems because they are virtual',
          detail: 'Virtual = safe.',
          consequence: 'weak',
          scoreDelta: 0,
          feedback:
            'Virtual does not mean safe. Old packages inside an image are a common breach ingredient.',
        },
      ],
    },
  ],
  debrief: {
    summary:
      'A container is a packaged, isolated way to run an app. An image is the blueprint; a container is a running copy. It is not the same thing as a full virtual machine.',
    whyItMatters:
      'Later lessons about “image scanning” and “ECR” only make sense after this picture clicks.',
    takeaways: [
      'Container ≈ lunchbox for software: app + what it needs.',
      'Image = recipe/package; container = running instance.',
      'Containers are usually lighter than VMs; neither is automatically secure.',
    ],
    relatedConcepts: ['container', 'container-image', 'virtual-machine', 'application', 'dockerfile'],
  },
}
