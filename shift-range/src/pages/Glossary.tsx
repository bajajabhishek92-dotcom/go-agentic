import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { glossary, glossaryCategories } from '../data/glossary'

export function Glossary() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return glossary.filter((term) => {
      if (category !== 'All' && term.category !== category) return false
      if (!q) return true
      return (
        term.term.toLowerCase().includes(q) ||
        term.definition.toLowerCase().includes(q) ||
        term.category.toLowerCase().includes(q) ||
        term.whyItMatters.toLowerCase().includes(q)
      )
    })
  }, [query, category])

  return (
    <div className="app-shell glossary-page">
      <p className="section__eyebrow">Fundamentals · Reference</p>
      <h1 className="section__title">Concept glossary</h1>
      <p className="section__lede">
        {glossary.length} DevSecOps terms with plain-language definitions. Pair with the{' '}
        <Link to="/fundamentals" style={{ color: 'var(--teal-700)', fontWeight: 700 }}>
          Fundamentals package
        </Link>{' '}
        how-it-works drills.
      </p>

      <div
        style={{
          display: 'grid',
          gap: '0.85rem',
          marginBottom: '1.25rem',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        }}
      >
        <label style={{ display: 'grid', gap: '0.35rem' }}>
          <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Filter terms</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. EC2, Lambda, container, IAM…"
            style={{
              padding: '0.75rem 0.9rem',
              borderRadius: 12,
              border: '1px solid var(--line)',
              background: 'rgba(255,255,255,0.8)',
            }}
          />
        </label>
        <label style={{ display: 'grid', gap: '0.35rem' }}>
          <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Category</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{
              padding: '0.75rem 0.9rem',
              borderRadius: 12,
              border: '1px solid var(--line)',
              background: 'rgba(255,255,255,0.8)',
            }}
          >
            <option value="All">All ({glossary.length})</option>
            {glossaryCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat} ({glossary.filter((t) => t.category === cat).length})
              </option>
            ))}
          </select>
        </label>
      </div>

      <p style={{ color: 'var(--ink-soft)', marginBottom: '0.85rem', fontWeight: 600 }}>
        Showing {filtered.length} term{filtered.length === 1 ? '' : 's'}
      </p>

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
