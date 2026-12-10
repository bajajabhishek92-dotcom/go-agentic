import { Link } from 'react-router-dom'
import { MAX_SCORE_BY_SCENARIO, scenarios } from '../data/scenarios'
import { useProgress } from '../hooks/useProgress'

export function Simulations() {
  const { progress, resetProgress } = useProgress()

  return (
    <div className="app-shell">
      <section className="section">
        <p className="section__eyebrow">All drills</p>
        <h1 className="section__title">Simulations</h1>
        <p className="section__lede">
          Pick a scenario. Each one has learning objectives, branching decisions, and a debrief tied
          to the glossary.
        </p>
        <div style={{ marginBottom: '1.25rem' }}>
          <button type="button" className="btn btn-ghost" onClick={resetProgress}>
            Reset local progress
          </button>
        </div>
        <div className="scenario-grid">
          {scenarios.map((scenario) => {
            const done = progress.completed.includes(scenario.id)
            const best = progress.bestScores[scenario.id]
            const max = MAX_SCORE_BY_SCENARIO[scenario.id]
            return (
              <Link key={scenario.id} to={`/play/${scenario.id}`} className="scenario-tile">
                <div
                  className="scenario-tile__accent"
                  style={{ background: scenario.accent }}
                  aria-hidden
                />
                <div className="scenario-tile__meta">
                  <span>
                    {scenario.difficulty} · {scenario.duration}
                  </span>
                  {done ? <span className="pill done">Cleared</span> : <span className="pill">Open</span>}
                </div>
                <h2 style={{ fontSize: '1.25rem', marginBottom: '0.45rem' }}>{scenario.title}</h2>
                <p>{scenario.blurb}</p>
                <div className="concept-chips" style={{ marginBottom: '0.6rem' }}>
                  {scenario.themes.map((theme) => (
                    <span key={theme} className="pill">
                      {theme}
                    </span>
                  ))}
                </div>
                <ul className="objectives">
                  {scenario.objectives.map((objective) => (
                    <li key={objective}>{objective}</li>
                  ))}
                </ul>
                {typeof best === 'number' && (
                  <p style={{ marginTop: '0.75rem', fontWeight: 700, color: 'var(--teal-900)' }}>
                    Best {best}/{max}
                  </p>
                )}
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
