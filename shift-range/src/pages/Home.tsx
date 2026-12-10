import { Link } from 'react-router-dom'
import {
  builderScenarios,
  MAX_SCORE_BY_SCENARIO,
  rangeScenarios,
  scenarios,
  starterScenarios,
} from '../data/scenarios'
import { glossary } from '../data/glossary'
import { useProgress } from '../hooks/useProgress'

export function Home() {
  const { progress } = useProgress()
  const completed = progress.completed.length
  const total = scenarios.length
  const pct = Math.round((completed / total) * 100)
  const continueId =
    progress.lastPlayed ??
    starterScenarios.find((s) => !progress.completed.includes(s.id))?.id ??
    starterScenarios[0]?.id ??
    scenarios[0].id
  const starterDone = starterScenarios.filter((s) => progress.completed.includes(s.id)).length

  return (
    <>
      <section className="hero">
        <div className="hero__atmosphere" aria-hidden />
        <div className="hero__content">
          <div className="hero__brand">Shift Range</div>
          <h1 className="hero__headline">Learn DevSecOps by breaking pipelines safely.</h1>
          <p className="hero__support">
            Never heard “container”? Start there. Plain-language fundamentals first, then DevSecOps
            decision drills when the words make sense.
          </p>
          <div className="hero__actions">
            <Link className="btn btn-primary" to={`/play/${continueId}`}>
              {completed ? 'Continue training' : 'Start: What is a container?'}
            </Link>
            <Link className="btn btn-secondary" to="/fundamentals">
              Beginner path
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
          <h2 className="section__title">Zero → words → judgment.</h2>
          <p className="section__lede">
            Absolute beginners start with containers and deploys. Then building blocks. Then Range
            pressure drills.
          </p>
          <div className="how-grid">
            <div className="how-step">
              <div className="how-step__num">01</div>
              <h3>Starter basics</h3>
              <p>
                {starterScenarios.length} plain-language drills ({starterDone} cleared) — container,
                deploy, pipeline, AWS, EC2/Lambda, DevSecOps.
              </p>
            </div>
            <div className="how-step">
              <div className="how-step__num">02</div>
              <h3>Building blocks</h3>
              <p>
                {builderScenarios.length} how-it-works drills + {glossary.length} glossary terms.
              </p>
            </div>
            <div className="how-step">
              <div className="how-step__num">03</div>
              <h3>Range judgment</h3>
              <p>{rangeScenarios.length} decision scenarios with consequences and debriefs.</p>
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
              <p className="section__eyebrow">Start here</p>
              <h2 className="section__title">Absolute beginner drills</h2>
              <p className="section__lede">
                If “container” is new, begin with step 1—no prior cloud experience required.
              </p>
            </div>
            <Link className="btn btn-ghost" to="/fundamentals">
              Full beginner path
            </Link>
          </div>
          <div className="scenario-grid">
            {starterScenarios.map((scenario, index) => {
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
                  <h3>
                    {index + 1}. {scenario.title}
                  </h3>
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
