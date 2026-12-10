import { useCallback, useEffect, useState } from 'react'
import type { ProgressState } from '../data/types'

const STORAGE_KEY = 'shift-range-progress-v1'

const empty: ProgressState = {
  completed: [],
  scores: {},
  bestScores: {},
}

function readProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return empty
    const parsed = JSON.parse(raw) as ProgressState
    return {
      completed: parsed.completed ?? [],
      scores: parsed.scores ?? {},
      bestScores: parsed.bestScores ?? {},
      lastPlayed: parsed.lastPlayed,
    }
  } catch {
    return empty
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(empty)

  useEffect(() => {
    setProgress(readProgress())
  }, [])

  const persist = useCallback((next: ProgressState) => {
    setProgress(next)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  }, [])

  const recordCompletion = useCallback(
    (scenarioId: string, score: number) => {
      const current = readProgress()
      const best = Math.max(current.bestScores[scenarioId] ?? 0, score)
      const completed = current.completed.includes(scenarioId)
        ? current.completed
        : [...current.completed, scenarioId]
      persist({
        completed,
        scores: { ...current.scores, [scenarioId]: score },
        bestScores: { ...current.bestScores, [scenarioId]: best },
        lastPlayed: scenarioId,
      })
    },
    [persist],
  )

  const resetProgress = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setProgress(empty)
  }, [])

  return { progress, recordCompletion, resetProgress }
}
