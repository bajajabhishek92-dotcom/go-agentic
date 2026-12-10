import { Link } from 'react-router-dom'
import { glossary, glossaryCategories } from '../data/glossary'
import { fundamentalScenarios, MAX_SCORE_BY_SCENARIO } from '../data/scenarios'
import { useProgress } from '../hooks/useProgress'

export function Fundamentals() {
  const { progress } = useProgress()
  const cleared = fundamentalScenarios.filter((s) => progress.completed.includes(s.id)).length

  return (
    <div className="app-shell">
      <section className="section">
        <p className="section__eyebrow">Fundamentals package</p>
        <h1 className="section__title">Learn how the pieces work</h1>
        <p className="section__lede">
          Start here if you are new to DevSecOps. Interactive how-it-works drills plus a full term
          glossary—then graduate to the Range decision scenarios.
        </p>

        <div className="progress-strip">
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
            <strong>
              Fundamentals drills — {cleared}/{fundamentalScenarios.length} cleared
            </strong>
            <span>{Math.round((cleared / Math.max(fundamentalScenarios.length, 1)) * 100)}%</span>
          </div>
          <div className="progress-strip__bar" aria-hidden>
            <div
              className="progress-strip__fill"
              style={{
                width: `${Math.round((cleared / Math.max(fundamentalScenarios.length, 1)) * 100)}%`,
              }}
            />
          </div>
        </div>

        <h2 style={{ fontSize: '1.35rem', margin: '1.5rem 0 0.85rem' }}>How-it-works simulations</h2>
        <div className="scenario-grid">
          {fundamentalScenarios.map((scenario) => {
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
                <h3>{scenario.title}</h3>
                <p>{scenario.blurb}</p>
                {typeof best === 'number' && (
                  <small style={{ color: 'var(--ink-soft)', fontWeight: 600 }}>
                    Best score {best}/{max}
                  </small>
                )}
              </Link>
            )
          })}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ fontSize: '1.35rem', marginBottom: '0.45rem' }}>
              Term glossary ({glossary.length})
            </h2>
            <p className="section__lede" style={{ marginBottom: '1rem' }}>
              Definitions across {glossaryCategories.length} categories. Open the full filterable
              glossary anytime from the nav.
            </p>
          </div>
          <Link className="btn btn-ghost" to="/glossary">
            Open full glossary
          </Link>
        </div>

        <div className="concept-chips" style={{ marginBottom: '1rem' }}>
          {glossaryCategories.map((category) => (
            <a key={category} className="concept-chip" href={`#cat-${category}`}>
              {category}
            </a>
          ))}
        </div>

        {glossaryCategories.map((category) => (
          <div key={category} id={`cat-${category}`} style={{ marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1.05rem', marginBottom: '0.55rem' }}>{category}</h3>
            <div className="glossary-grid">
              {glossary
                .filter((term) => term.category === category)
                .map((term) => (
                  <article key={term.id} id={term.id} className="glossary-item">
                    <div className="glossary-item__cat">{term.category}</div>
                    <h3>{term.term}</h3>
                    <p style={{ marginTop: '0.45rem' }}>{term.definition}</p>
                    <p style={{ marginTop: '0.55rem' }}>
                      <strong style={{ color: 'var(--ink)' }}>Why it matters: </strong>
                      {term.whyItMatters}
                    </p>
                  </article>
                ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}
