import type { Scenario } from '../types'
import { shiftLeftScenario } from './shiftLeft'
import { secretsScenario } from './secrets'
import { scanTriageScenario } from './scanTriage'
import { containerIacScenario } from './containerIac'
import { supplyChainScenario } from './supplyChain'

export const scenarios: Scenario[] = [
  shiftLeftScenario,
  secretsScenario,
  scanTriageScenario,
  containerIacScenario,
  supplyChainScenario,
].sort((a, b) => a.order - b.order)

export function getScenario(id: string): Scenario | undefined {
  return scenarios.find((s) => s.id === id)
}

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
