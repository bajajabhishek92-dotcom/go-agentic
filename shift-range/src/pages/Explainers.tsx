import { useMemo } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { explainersSorted, getExplainer } from '../data/explainers'
import { getTerm } from '../data/glossary'
import { getScenario } from '../data/scenarios'

export function ExplainersIndex() {
  return (
    <div className="app-shell">
      <section className="section">
        <p className="section__eyebrow">Explainers</p>
        <h1 className="section__title">Core concepts, explained</h1>
        <p className="section__lede">
          Read these first if you are new. Each chapter is plain language, neatly segmented—then
          practice with a matching starter drill when you are ready.
        </p>

        <ol className="explainer-index">
          {explainersSorted.map((chapter) => (
            <li key={chapter.id}>
              <Link to={`/explainers/${chapter.id}`} className="explainer-index__card">
                <div className="explainer-index__num">{String(chapter.order).padStart(2, '0')}</div>
                <div>
                  <div className="explainer-index__meta">
                    <span>{chapter.minutes}</span>
                    <span>{chapter.tags.join(' · ')}</span>
                  </div>
                  <h2>{chapter.title}</h2>
                  <p>{chapter.subtitle}</p>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}

export function ExplainerChapterPage() {
  const { chapterId = '' } = useParams()
  const navigate = useNavigate()
  const chapter = getExplainer(chapterId)

  const adjacent = useMemo(() => {
    if (!chapter) return { prev: undefined, next: undefined }
    const idx = explainersSorted.findIndex((c) => c.id === chapter.id)
    return {
      prev: idx > 0 ? explainersSorted[idx - 1] : undefined,
      next: idx < explainersSorted.length - 1 ? explainersSorted[idx + 1] : undefined,
    }
  }, [chapter])

  if (!chapter) {
    return <Navigate to="/explainers" replace />
  }

  return (
    <div className="app-shell explainer-layout">
      <aside className="explainer-nav" aria-label="Explainer chapters">
        <Link to="/explainers" className="explainer-nav__all">
          All explainers
        </Link>
        <ol>
          {explainersSorted.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={item.id === chapter.id ? 'active' : ''}
                onClick={() => navigate(`/explainers/${item.id}`)}
              >
                <span>{String(item.order).padStart(2, '0')}</span>
                {item.title}
              </button>
            </li>
          ))}
        </ol>
      </aside>

      <article className="explainer-article">
        <p className="section__eyebrow">
          Chapter {chapter.order} of {explainersSorted.length} · {chapter.minutes}
        </p>
        <h1 className="section__title">{chapter.title}</h1>
        <p className="section__lede">{chapter.subtitle}</p>

        <div className="concept-chips" style={{ marginBottom: '1.25rem' }}>
          {chapter.tags.map((tag) => (
            <span key={tag} className="pill">
              {tag}
            </span>
          ))}
        </div>

        {chapter.blocks.map((block) => (
          <section key={block.heading} className="explainer-block">
            <h2>{block.heading}</h2>
            {block.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {block.bullets && (
              <ul>
                {block.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {block.steps && (
              <div className="explainer-steps">
                <h3>Do this</h3>
                <ol>
                  {block.steps.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </div>
            )}
            {block.example && (
              <div className="explainer-example">
                <h3>{block.example.title}</h3>
                <pre>
                  <code>{block.example.code}</code>
                </pre>
              </div>
            )}
            {block.checklist && (
              <div className="explainer-checklist">
                <h3>Done when</h3>
                <ul>
                  {block.checklist.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
            {block.callout && <aside className="explainer-callout">{block.callout}</aside>}
          </section>
        ))}

        {(chapter.relatedTermIds?.length || chapter.relatedDrillIds?.length) && (
          <section className="explainer-block explainer-related">
            <h2>Go deeper</h2>
            {chapter.relatedTermIds && chapter.relatedTermIds.length > 0 && (
              <div style={{ marginBottom: '0.85rem' }}>
                <h3>Glossary</h3>
                <div className="concept-chips">
                  {chapter.relatedTermIds.map((id) => {
                    const term = getTerm(id)
                    return (
                      <Link key={id} className="concept-chip" to={`/glossary#${id}`}>
                        {term?.term ?? id}
                      </Link>
                    )
                  })}
                </div>
              </div>
            )}
            {chapter.relatedDrillIds && chapter.relatedDrillIds.length > 0 && (
              <div>
                <h3>Practice drills</h3>
                <div className="concept-chips">
                  {chapter.relatedDrillIds.map((id) => {
                    const scenario = getScenario(id)
                    return (
                      <Link key={id} className="concept-chip" to={`/play/${id}`}>
                        {scenario?.title ?? id}
                      </Link>
                    )
                  })}
                </div>
              </div>
            )}
          </section>
        )}

        <nav className="explainer-pager" aria-label="Chapter pagination">
          {adjacent.prev ? (
            <Link className="btn btn-ghost" to={`/explainers/${adjacent.prev.id}`}>
              ← {adjacent.prev.title}
            </Link>
          ) : (
            <span />
          )}
          {adjacent.next ? (
            <Link className="btn btn-primary" to={`/explainers/${adjacent.next.id}`}>
              Next: {adjacent.next.title}
            </Link>
          ) : (
            <Link className="btn btn-primary" to="/fundamentals">
              Practice on Fundamentals
            </Link>
          )}
        </nav>
      </article>
    </div>
  )
}
