import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import type { Accent } from './types'
import { Background, TopBar } from './components/layout'
import Home from './pages/Home'
import ExperiencePage from './pages/ExperiencePage'
import EducationPage from './pages/EducationPage'
import ProjectsPage from './pages/ProjectsPage'

export default function App() {
  // Accent lives here (above the router), so the choice persists across pages.
  const [accent, setAccent] = useState<Accent>('cycle')

  useEffect(() => {
    const root = document.documentElement
    if (accent === 'cycle') {
      document.body.classList.add('cycle')
      root.style.removeProperty('--hue')
    } else {
      document.body.classList.remove('cycle')
      root.style.setProperty('--hue', String(accent))
    }
  }, [accent])

  return (
    <>
      <Background />
      <TopBar accent={accent} onChange={setAccent} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/education" element={<EducationPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
      </Routes>
    </>
  )
}
