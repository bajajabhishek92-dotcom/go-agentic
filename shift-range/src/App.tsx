import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Fundamentals } from './pages/Fundamentals'
import { Glossary } from './pages/Glossary'
import { Home } from './pages/Home'
import { Play } from './pages/Play'
import { Simulations } from './pages/Simulations'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="fundamentals" element={<Fundamentals />} />
          <Route path="simulations" element={<Simulations />} />
          <Route path="glossary" element={<Glossary />} />
          <Route path="play/:scenarioId" element={<Play />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
