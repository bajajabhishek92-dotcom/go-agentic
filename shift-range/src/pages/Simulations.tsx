import { Link } from 'react-router-dom'
import {
  builderScenarios,
  MAX_SCORE_BY_SCENARIO,
  rangeScenarios,
  starterScenarios,
} from '../data/scenarios'
import type { Scenario } from '../data/types'
import { useProgress } from '../hooks/useProgress'

function ScenarioList({ items }: { items: Scenario[] }) {
  const { progress } = useProgress()
  return (
    <div className="scenario-grid">
      {items.map((scenario) => {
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
  )
}

export function Simulations() {
  const { resetProgress } = useProgress()

  return (
    <div className="app-shell">
      <section className="section">
        <p className="section__eyebrow">All drills</p>
        <h1 className="section__title">Simulations</h1>
        <p className="section__lede">
          Absolute beginners start with “what is a container?” Builders learn the machinery. Range
          drills add delivery pressure.
        </p>
        <div style={{ marginBottom: '1.25rem', display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
          <Link className="btn btn-ghost" to="/fundamentals">
            Beginner path
          </Link>
          <button type="button" className="btn btn-ghost" onClick={resetProgress}>
            Reset local progress
          </button>
        </div>

        <h2 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Starter — absolute beginner</h2>
        <p className="section__lede">Plain language before acronyms.</p>
        <ScenarioList items={starterScenarios} />

        <h2 style={{ fontSize: '1.35rem', margin: '2rem 0 0.75rem' }}>Builder — how it works</h2>
        <p className="section__lede">Pipelines, scanners, secrets, gates, AWS controls.</p>
        <ScenarioList items={builderScenarios} />

        <h2 style={{ fontSize: '1.35rem', margin: '2rem 0 0.75rem' }}>Range drills</h2>
        <p className="section__lede">Decision scenarios with blast-radius tradeoffs.</p>
        <ScenarioList items={rangeScenarios} />
      </section>
    </div>
  )
}
