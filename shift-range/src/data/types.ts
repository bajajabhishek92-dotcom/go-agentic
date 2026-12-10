export type ChoiceConsequence = 'strong' | 'mixed' | 'weak'

export interface ScenarioChoice {
  id: string
  label: string
  detail: string
  consequence: ChoiceConsequence
  feedback: string
  scoreDelta: number
  nextStepId?: string
  tags?: string[]
}

export interface ScenarioStep {
  id: string
  title: string
  narrative: string
  prompt: string
  kind: 'choice' | 'configure' | 'triage' | 'gate'
  choices: ScenarioChoice[]
  multiSelect?: boolean
  minSelect?: number
  maxSelect?: number
  pipelineHint?: string[]
  conceptIds?: string[]
}

export interface ScenarioDebrief {
  summary: string
  whyItMatters: string
  takeaways: string[]
  relatedConcepts: string[]
}

export type ScenarioTrack = 'fundamentals' | 'range'
export type ScenarioLevel = 'starter' | 'builder' | 'operator'

export interface Scenario {
  id: string
  order: number
  track: ScenarioTrack
  /** starter = absolute beginner (e.g. “what is a container”) */
  level: ScenarioLevel
  title: string
  shortTitle: string
  duration: string
  difficulty: 'Starter' | 'Intro' | 'Core' | 'Advanced'
  blurb: string
  objectives: string[]
  themes: string[]
  accent: string
  steps: ScenarioStep[]
  debrief: ScenarioDebrief
}

export interface GlossaryTerm {
  id: string
  term: string
  category: string
  definition: string
  whyItMatters: string
}

export interface ProgressState {
  completed: string[]
  scores: Record<string, number>
  bestScores: Record<string, number>
  lastPlayed?: string
}
