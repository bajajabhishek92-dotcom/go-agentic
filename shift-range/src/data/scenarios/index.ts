import type { Scenario, ScenarioLevel, ScenarioTrack } from '../types'
import { whatIsContainerScenario } from './whatIsContainer'
import { whatIsAppDeployScenario } from './whatIsAppDeploy'
import { whatIsPipelineScenario } from './whatIsPipeline'
import { whatIsAwsBasicsScenario } from './whatIsAwsBasics'
import { whatIsAwsServicesScenario } from './whatIsAwsServices'
import { whatIsDevSecOpsScenario } from './whatIsDevSecOps'
import { pipelineFlowScenario } from './pipelineFlow'
import { scannerTypesScenario } from './scannerTypes'
import { secretsPathScenario } from './secretsPath'
import { policyGateScenario } from './policyGate'
import { awsCloudScenario } from './awsCloud'
import { shiftLeftScenario } from './shiftLeft'
import { secretsScenario } from './secrets'
import { scanTriageScenario } from './scanTriage'
import { containerIacScenario } from './containerIac'
import { supplyChainScenario } from './supplyChain'

export const scenarios: Scenario[] = [
  whatIsContainerScenario,
  whatIsAppDeployScenario,
  whatIsPipelineScenario,
  whatIsAwsBasicsScenario,
  whatIsAwsServicesScenario,
  whatIsDevSecOpsScenario,
  pipelineFlowScenario,
  scannerTypesScenario,
  secretsPathScenario,
  policyGateScenario,
  awsCloudScenario,
  shiftLeftScenario,
  secretsScenario,
  scanTriageScenario,
  containerIacScenario,
  supplyChainScenario,
].sort((a, b) => a.order - b.order)

export function getScenario(id: string): Scenario | undefined {
  return scenarios.find((s) => s.id === id)
}

export function scenariosByTrack(track: ScenarioTrack): Scenario[] {
  return scenarios.filter((s) => s.track === track)
}

export function scenariosByLevel(level: ScenarioLevel): Scenario[] {
  return scenarios.filter((s) => s.level === level)
}

export const fundamentalScenarios = scenariosByTrack('fundamentals')
export const rangeScenarios = scenariosByTrack('range')
export const starterScenarios = scenariosByLevel('starter')
export const builderScenarios = scenariosByLevel('builder')

export const MAX_SCORE_BY_SCENARIO: Record<string, number> = Object.fromEntries(
  scenarios.map((scenario) => {
    const max = scenario.steps.reduce((sum, step) => {
      if (step.multiSelect) {
        const positive = step.choices
          .filter((c) => c.scoreDelta > 0)
          .sort((a, b) => b.scoreDelta - a.scoreDelta)
        const take = Math.min(step.maxSelect ?? positive.length, positive.length)
        return sum + positive.slice(0, take).reduce((s, c) => s + c.scoreDelta, 0)
      }
      const best = Math.max(...step.choices.map((c) => c.scoreDelta), 0)
      return sum + best
    }, 0)
    return [scenario.id, max]
  }),
)
