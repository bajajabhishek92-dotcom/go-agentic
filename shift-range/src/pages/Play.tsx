import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { getTerm } from '../data/glossary'
import { getScenario, MAX_SCORE_BY_SCENARIO } from '../data/scenarios'
import type { ScenarioChoice } from '../data/types'
import { useProgress } from '../hooks/useProgress'

export function Play() {
  const { scenarioId = '' } = useParams()
  const scenario = getScenario(scenarioId)
  const navigate = useNavigate()
  const { recordCompletion } = useProgress()

  const [stepId, setStepId] = useState(scenario?.steps[0]?.id ?? '')
  const [selected, setSelected] = useState<string[]>([])
  const [resolved, setResolved] = useState<ScenarioChoice[]>([])
  const [score, setScore] = useState(0)
  const [showDebrief, setShowDebrief] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (!scenario) return
    setStepId(scenario.steps[0].id)
    setSelected([])
    setResolved([])
    setScore(0)
    setShowDebrief(false)
    setSaved(false)
  }, [scenarioId, scenario])

  const step = useMemo(
    () => scenario?.steps.find((s) => s.id === stepId),
    [scenario, stepId],
  )

  if (!scenario) {
    return <Navigate to="/simulations" replace />
  }

  const active = scenario
  const stepIndex = active.steps.findIndex((s) => s.id === stepId)
  const maxScore = MAX_SCORE_BY_SCENARIO[active.id] ?? 0
  const multi = Boolean(step?.multiSelect)
  const isLastStep = stepIndex >= active.steps.length - 1

  function toggleChoice(id: string) {
    if (resolved.length || !step) return
    if (!multi) {
      setSelected([id])
      return
    }
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id)
      const max = step.maxSelect ?? 99
      if (prev.length >= max) return prev
      return [...prev, id]
    })
  }

  function commitSelection() {
    if (!step || !selected.length) return
    if (multi && selected.length < (step.minSelect ?? 1)) return

    const picks = step.choices.filter((c) => selected.includes(c.id))
    const delta = picks.reduce((sum, c) => sum + c.scoreDelta, 0)
    setScore((s) => s + Math.max(delta, 0))
    setResolved(picks)
  }

  function goToDebrief(finalScore: number) {
    setShowDebrief(true)
    if (!saved) {
      recordCompletion(active.id, finalScore)
      setSaved(true)
    }
  }

  function advance() {
    if (!step || !resolved.length) return

    // Explicit next from single choice
    const nextFromChoice = !multi ? resolved[0]?.nextStepId : undefined
    if (nextFromChoice) {
      const exists = active.steps.some((s) => s.id === nextFromChoice)
      if (exists) {
        setStepId(nextFromChoice)
        setSelected([])
        setResolved([])
        return
      }
    }

    // Sequential fallback
    if (!isLastStep) {
      setStepId(active.steps[stepIndex + 1].id)
      setSelected([])
      setResolved([])
      return
    }

    goToDebrief(score)
  }

  function restart() {
    setStepId(active.steps[0].id)
    setSelected([])
    setResolved([])
    setScore(0)
    setShowDebrief(false)
    setSaved(false)
  }

  const canCommit =
    selected.length > 0 &&
    (!multi || selected.length >= (step?.minSelect ?? 1)) &&
    resolved.length === 0

  const willFinish =
    isLastStep ||
    (!multi && resolved[0] && !resolved[0].nextStepId) ||
    (!multi &&
      resolved[0]?.nextStepId &&
      !active.steps.some((s) => s.id === resolved[0].nextStepId))

  const rating =
    score >= maxScore * 0.8 ? 'Sharp instincts' : score >= maxScore * 0.5 ? 'Solid judgment' : 'Keep drilling'

  return (
    <div className="app-shell play-layout">
      <main className="play-main">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <div className="step-kicker">
              {showDebrief
                ? `${active.shortTitle} · Complete`
                : `${active.shortTitle} · Step ${Math.min(stepIndex + 1, active.steps.length)}/${active.steps.length}`}
            </div>
            <h1 className="step-title">{showDebrief ? 'Debrief' : step?.title}</h1>
          </div>
          <Link className="btn btn-ghost" to="/simulations">
            Exit
          </Link>
        </div>

        {!showDebrief && step && (
          <>
            {step.pipelineHint && (
              <div className="pipeline" aria-label="Pipeline stages">
                {step.pipelineHint.map((stage) => (
                  <span key={stage} className="pipeline__stage">
                    {stage}
                  </span>
                ))}
              </div>
            )}

            <p className="narrative">{step.narrative}</p>
            <p className="prompt">{step.prompt}</p>
            {multi && (
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-soft)', marginBottom: '0.75rem' }}>
                Select {step.minSelect ?? 1}
                {step.maxSelect ? `–${step.maxSelect}` : '+'} options, then lock in.
              </p>
            )}

            <div className="choice-list" role={multi ? 'group' : 'radiogroup'}>
              {step.choices.map((choice) => {
                const isSelected = selected.includes(choice.id)
                const isResolved = resolved.some((r) => r.id === choice.id)
                const consequenceClass =
                  resolved.length && isResolved ? choice.consequence : isSelected ? 'selected' : ''
                return (
                  <button
                    key={choice.id}
                    type="button"
                    className={`choice ${consequenceClass}`}
                    onClick={() => toggleChoice(choice.id)}
                    disabled={resolved.length > 0}
                    aria-pressed={isSelected}
                  >
                    <div className="choice__label">{choice.label}</div>
                    <div className="choice__detail">{choice.detail}</div>
                  </button>
                )
              })}
            </div>

            {resolved.length > 0 && (
              <div className="feedback">
                {resolved.map((choice) => (
                  <p key={choice.id} style={{ marginBottom: resolved.length > 1 ? '0.65rem' : 0 }}>
                    <strong>
                      {choice.consequence === 'strong'
                        ? 'Good thinking. '
                        : choice.consequence === 'mixed'
                          ? 'Partly right. '
                          : 'Not quite. '}
                    </strong>
                    {choice.feedback}
                  </p>
                ))}
              </div>
            )}

            <div className="play-actions">
              {resolved.length === 0 ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={!canCommit}
                  onClick={commitSelection}
                >
                  Lock decision
                </button>
              ) : (
                <button type="button" className="btn btn-primary" onClick={advance}>
                  {willFinish ? 'View debrief' : 'Continue'}
                </button>
              )}
            </div>
          </>
        )}

        {showDebrief && (
          <div className="debrief">
            <p className="narrative">{active.debrief.summary}</p>
            <div>
              <h2 style={{ fontSize: '1.15rem', marginBottom: '0.35rem' }}>Why it matters</h2>
              <p className="narrative">{active.debrief.whyItMatters}</p>
            </div>
            <div>
              <h2 style={{ fontSize: '1.15rem', marginBottom: '0.35rem' }}>Takeaways</h2>
              <ul>
                {active.debrief.takeaways.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 style={{ fontSize: '1.15rem', marginBottom: '0.35rem' }}>Related concepts</h2>
              <div className="concept-chips">
                {active.debrief.relatedConcepts.map((id) => {
                  const term = getTerm(id)
                  return (
                    <button
                      key={id}
                      type="button"
                      className="concept-chip"
                      onClick={() => navigate(`/glossary#${id}`)}
                    >
                      {term?.term ?? id}
                    </button>
                  )
                })}
              </div>
            </div>
            <div className="feedback">
              <strong>
                Score {score}/{maxScore} — {rating}
              </strong>
            </div>
            <div className="play-actions">
              <button type="button" className="btn btn-primary" onClick={restart}>
                Replay scenario
              </button>
              <Link className="btn btn-secondary dark" to="/simulations">
                Next simulation
              </Link>
            </div>
          </div>
        )}
      </main>

      <aside className="side-panel">
        <h3>Learning objectives</h3>
        <ul className="objectives">
          {active.objectives.map((objective) => (
            <li key={objective}>{objective}</li>
          ))}
        </ul>

        <div className="score-meter">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
            <strong>Live score</strong>
            <span>
              {score}/{maxScore}
            </span>
          </div>
          <div className="progress-strip__bar">
            <div
              className="progress-strip__fill"
              style={{ width: `${maxScore ? Math.min(100, (score / maxScore) * 100) : 0}%` }}
            />
          </div>
        </div>

        {step?.conceptIds && !showDebrief && (
          <div style={{ marginTop: '1rem' }}>
            <h3>On this step</h3>
            <div className="concept-chips">
              {step.conceptIds.map((id) => {
                const term = getTerm(id)
                return (
                  <button
                    key={id}
                    type="button"
                    className="concept-chip"
                    onClick={() => navigate(`/glossary#${id}`)}
                    title={term?.definition}
                  >
                    {term?.term ?? id}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        <div style={{ marginTop: '1rem' }}>
          <h3>Themes</h3>
          <div className="concept-chips">
            {active.themes.map((theme) => (
              <span key={theme} className="pill">
                {theme}
              </span>
            ))}
          </div>
        </div>
      </aside>
    </div>
  )
}
