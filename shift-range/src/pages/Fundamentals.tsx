import { Link } from 'react-router-dom'
import { glossary, glossaryCategories } from '../data/glossary'
import {
  builderScenarios,
  MAX_SCORE_BY_SCENARIO,
  starterScenarios,
} from '../data/scenarios'
import type { Scenario } from '../data/types'
import { useProgress } from '../hooks/useProgress'

function DrillGrid({ items }: { items: Scenario[] }) {
  const { progress } = useProgress()
  return (
    <div className="scenario-grid">
      {items.map((scenario, index) => {
        const done = progress.completed.includes(scenario.id)
        const best = progress.bestScores[scenario.id]
        const max = MAX_SCORE_BY_SCENARIO[scenario.id]
        return (
          <Link
            key={scenario.id}
            to={`/play/${scenario.id}`}
            className="scenario-tile"
            style={{ animationDelay: `${index * 60}ms` }}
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
              {done ? <span className="pill done">Cleared</span> : <span className="pill">Open</span>}
            </div>
            <h3>
              {scenario.level === 'starter' ? `${index + 1}. ` : ''}
              {scenario.title}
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
  )
}

export function Fundamentals() {
  const { progress } = useProgress()
  const starterDone = starterScenarios.filter((s) => progress.completed.includes(s.id)).length
  const nextStarter =
    starterScenarios.find((s) => !progress.completed.includes(s.id)) ?? starterScenarios[0]
  const basicsTerms = glossary.filter((t) => t.category === 'Basics')

  return (
    <div className="app-shell">
      <section className="section">
        <p className="section__eyebrow">Practice drills</p>
        <h1 className="section__title">Start from zero if you need to</h1>
        <p className="section__lede">
          Prefer reading first? Open the{' '}
          <Link to="/explainers" style={{ color: 'var(--teal-700)', fontWeight: 700 }}>
            Explainers
          </Link>{' '}
          for segmented lessons. These drills check that the ideas stuck—then you climb into builder
          and Range work.
        </p>

        <div className="progress-strip">
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <strong>
              Starter path — {starterDone}/{starterScenarios.length} cleared
            </strong>
            <Link className="btn btn-primary" to={`/play/${nextStarter.id}`}>
              {starterDone === 0 ? 'Start with: What is a container?' : 'Continue starter path'}
            </Link>
          </div>
          <div className="progress-strip__bar" aria-hidden>
            <div
              className="progress-strip__fill"
              style={{
                width: `${Math.round((starterDone / Math.max(starterScenarios.length, 1)) * 100)}%`,
              }}
            />
          </div>
        </div>

        <h2 style={{ fontSize: '1.35rem', margin: '1.75rem 0 0.5rem' }}>
          1. Start here — absolute beginner
        </h2>
        <p className="section__lede">
          Recommended order. If someone says a word you do not know, open Basics in the glossary
          below.
        </p>
        <DrillGrid items={starterScenarios} />

        <h2 style={{ fontSize: '1.35rem', margin: '2rem 0 0.5rem' }}>
          2. Next — DevSecOps building blocks
        </h2>
        <p className="section__lede">
          After the starter path: how pipelines, scanners, secrets, gates, and AWS controls fit
          together.
        </p>
        <DrillGrid items={builderScenarios} />
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ fontSize: '1.35rem', marginBottom: '0.45rem' }}>
              Basics glossary first ({basicsTerms.length})
            </h2>
            <p className="section__lede" style={{ marginBottom: '1rem' }}>
              Plain definitions for container, deploy, cloud, and friends. Full catalog has{' '}
              {glossary.length} terms across {glossaryCategories.length} categories.
            </p>
          </div>
          <Link className="btn btn-ghost" to="/glossary">
            Open full glossary
          </Link>
        </div>

        <div className="glossary-grid" style={{ marginBottom: '1.5rem' }}>
          {basicsTerms.map((term) => (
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
                  <article key={term.id} className="glossary-item">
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
