import { NavLink, Outlet } from 'react-router-dom'

export function Layout() {
  return (
    <>
      <div className="app-shell">
        <header className="site-header">
          <NavLink to="/" className="brand-mark" aria-label="Shift Range home">
            <span className="brand-mark__glyph" aria-hidden>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M2 12 L8 3 L14 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="8" cy="13" r="1.2" fill="currentColor" />
              </svg>
            </span>
            Shift Range
          </NavLink>
          <nav className="nav-links" aria-label="Primary">
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/explainers">Explainers</NavLink>
            <NavLink to="/fundamentals">Drills</NavLink>
            <NavLink to="/simulations">Simulations</NavLink>
            <NavLink to="/glossary">Glossary</NavLink>
          </nav>
        </header>
      </div>
      <Outlet />
      <div className="app-shell">
        <footer className="site-footer">
          Shift Range — practice DevSecOps decisions before production practices them on you.
        </footer>
      </div>
    </>
  )
}
