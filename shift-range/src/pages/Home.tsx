import { Link } from 'react-router-dom'
import {
  fundamentalScenarios,
  MAX_SCORE_BY_SCENARIO,
  rangeScenarios,
  scenarios,
} from '../data/scenarios'
import { glossary } from '../data/glossary'
import { useProgress } from '../hooks/useProgress'

export function Home() {
  const { progress } = useProgress()
  const completed = progress.completed.length
  const total = scenarios.length
  const pct = Math.round((completed / total) * 100)
  const continueId = progress.lastPlayed ?? fundamentalScenarios[0]?.id ?? scenarios[0].id

  return (
    <>
      <section className="hero">
        <div className="hero__atmosphere" aria-hidden />
        <div className="hero__content">
          <div className="hero__brand">Shift Range</div>
          <h1 className="hero__headline">Learn DevSecOps by breaking pipelines safely.</h1>
          <p className="hero__support">
            Fundamentals for how the pieces work, then Range drills for shift-left gates, secrets,
            SCA/SAST/DAST triage, image &amp; IaC policy, and supply-chain response.
          </p>
          <div className="hero__actions">
            <Link className="btn btn-primary" to={`/play/${continueId}`}>
              {completed ? 'Continue training' : 'Enter the range'}
            </Link>
            <Link className="btn btn-secondary" to="/fundamentals">
              Fundamentals package
            </Link>
          </div>
        </div>
      </section>

      <div className="app-shell">
        <section className="section">
          <div className="progress-strip">
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
              <strong>
                Range progress — {completed}/{total} cleared
              </strong>
              <span>{pct}%</span>
            </div>
            <div className="progress-strip__bar" aria-hidden>
              <div className="progress-strip__fill" style={{ width: `${pct}%` }} />
            </div>
          </div>

          <p className="section__eyebrow">Learning path</p>
          <h2 className="section__title">Fundamentals first. Then the Range.</h2>
          <p className="section__lede">
            Build vocabulary and mental models, then practice high-pressure decisions with
            consequences and debriefs.
          </p>
          <div className="how-grid">
            <div className="how-step">
              <div className="how-step__num">01</div>
              <h3>Learn the machinery</h3>
              <p>
                {fundamentalScenarios.length} how-it-works drills plus {glossary.length} glossary
                terms.
              </p>
            </div>
            <div className="how-step">
              <div className="how-step__num">02</div>
              <h3>Make the call</h3>
              <p>{rangeScenarios.length} Range scenarios under delivery pressure and real tradeoffs.</p>
            </div>
            <div className="how-step">
              <div className="how-step__num">03</div>
              <h3>Lock the learning</h3>
              <p>See consequences, skim the debrief, and jump related glossary terms.</p>
            </div>
          </div>
        </section>

        <section className="section">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: '1rem',
              flexWrap: 'wrap',
              alignItems: 'end',
            }}
          >
            <div>
              <p className="section__eyebrow">Fundamentals package</p>
              <h2 className="section__title">How things work</h2>
              <p className="section__lede">
                Pipelines, scanner types, secret paths, and policy gates—interactive, not slides.
              </p>
            </div>
            <Link className="btn btn-ghost" to="/fundamentals">
              Open package
            </Link>
          </div>
          <div className="scenario-grid">
            {fundamentalScenarios.map((scenario, index) => {
              const done = progress.completed.includes(scenario.id)
              const best = progress.bestScores[scenario.id]
              const max = MAX_SCORE_BY_SCENARIO[scenario.id]
              return (
                <Link
                  key={scenario.id}
                  to={`/play/${scenario.id}`}
                  className="scenario-tile"
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  <div
                    className="scenario-tile__accent"
                    style={{ background: scenario.accent }}
                    aria-hidden
                  />
                  <div className="scenario-tile__meta">
                    <span>
                      {scenario.difficulty} · {scenario.duration}
                    </span>
                    {done ? (
                      <span className="pill done">Cleared</span>
                    ) : (
                      <span className="pill">Open</span>
                    )}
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

        <section className="section">
          <p className="section__eyebrow">Range drills</p>
          <h2 className="section__title">Decision scenarios</h2>
          <p className="section__lede">
            Progress saves in this browser so you can resume between sessions.
          </p>
          <div className="scenario-grid">
            {rangeScenarios.map((scenario, index) => {
              const done = progress.completed.includes(scenario.id)
              const best = progress.bestScores[scenario.id]
              const max = MAX_SCORE_BY_SCENARIO[scenario.id]
              return (
                <Link
                  key={scenario.id}
                  to={`/play/${scenario.id}`}
                  className="scenario-tile"
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  <div
                    className="scenario-tile__accent"
                    style={{ background: scenario.accent }}
                    aria-hidden
                  />
                  <div className="scenario-tile__meta">
                    <span>
                      {scenario.difficulty} · {scenario.duration}
                    </span>
                    {done ? (
                      <span className="pill done">Cleared</span>
                    ) : (
                      <span className="pill">Open</span>
                    )}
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
      </div>
    </>
  )
}
