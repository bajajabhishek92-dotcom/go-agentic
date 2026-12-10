import { useMemo, useState } from 'react'
import { glossary } from '../data/glossary'

export function Glossary() {
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return glossary
    return glossary.filter(
      (term) =>
        term.term.toLowerCase().includes(q) ||
        term.definition.toLowerCase().includes(q) ||
        term.category.toLowerCase().includes(q),
    )
  }, [query])

  return (
    <div className="app-shell glossary-page">
      <p className="section__eyebrow">Reference</p>
      <h1 className="section__title">Concept glossary</h1>
      <p className="section__lede">
        Short definitions you can open mid-simulation. Use them as a field guide, not a textbook.
      </p>
      <label style={{ display: 'grid', gap: '0.35rem', marginBottom: '1.25rem', maxWidth: 420 }}>
        <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Filter terms</span>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. SAST, secrets, gate…"
          style={{
            padding: '0.75rem 0.9rem',
            borderRadius: 12,
            border: '1px solid var(--line)',
            background: 'rgba(255,255,255,0.8)',
          }}
        />
      </label>
      <div className="glossary-grid">
        {filtered.map((term) => (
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
        {filtered.length === 0 && <p>No terms match that filter.</p>}
      </div>
    </div>
  )
}
