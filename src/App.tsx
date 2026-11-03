import { useCallback, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import MobileNav from './components/MobileNav'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import HomePage from './pages/HomePage'
import ModulePage from './pages/ModulePage'
import LessonPage from './pages/LessonPage'
import NotFoundPage from './pages/NotFoundPage'
import StatMathPage from './pages/StatMathPage'
import DsCoursePage from './pages/DsCoursePage'
import NotesPage from './pages/roadmap/NotesPage'
import ProgressPage from './pages/roadmap/ProgressPage'
import ProjectsPage from './pages/roadmap/ProjectsPage'
import ResourcesPage from './pages/roadmap/ResourcesPage'
import RoadmapMonthPage from './pages/roadmap/RoadmapMonthPage'
import RoadmapPage from './pages/roadmap/RoadmapPage'
import RoadmapWeekPage from './pages/roadmap/RoadmapWeekPage'
import TodayPage from './pages/roadmap/TodayPage'
import { useApp } from './context/AppContext'

const MOBILE_BREAKPOINT = 880

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { sidebarCollapsed, toggleSidebarCollapsed } = useApp()
  const location = useLocation()

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const handleMenuClick = useCallback(() => {
    if (window.innerWidth <= MOBILE_BREAKPOINT) setMobileOpen((s) => !s)
    else toggleSidebarCollapsed()
  }, [toggleSidebarCollapsed])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      // Shift is excluded so Ctrl/Cmd+Shift+B stays with the browser.
      if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'b') {
        e.preventDefault()
        handleMenuClick()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleMenuClick])

  return (
    <div className="app-shell">
      <Sidebar
        mobileOpen={mobileOpen}
        desktopCollapsed={sidebarCollapsed}
        onNavigate={() => setMobileOpen(false)}
      />
      <div className={`overlay${mobileOpen ? ' show' : ''}`} onClick={() => setMobileOpen(false)}></div>
      <div className="main">
        <Topbar onMenuClick={handleMenuClick} />
        <main id="content" className="content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/module/:moduleId" element={<ModulePage />} />
            <Route path="/lesson/:moduleId/:lessonId" element={<LessonPage />} />
            {/* Statistical Theory & Mathematics — a separate lesson track. */}
            <Route path="/math" element={<StatMathPage />} />
            <Route path="/math/:moduleId" element={<ModulePage track="math" />} />
            <Route path="/math/:moduleId/:lessonId" element={<LessonPage track="math" />} />
            {/* Coding for Data Science & Data Management — the third track. */}
            <Route path="/ds" element={<DsCoursePage />} />
            <Route path="/ds/:moduleId" element={<ModulePage track="ds" />} />
            <Route path="/ds/:moduleId/:lessonId" element={<LessonPage track="ds" />} />
            {/* Part 2 — the 24-month external-resource roadmap. */}
            <Route path="/roadmap" element={<RoadmapPage />} />
            <Route path="/roadmap/:monthId" element={<RoadmapMonthPage />} />
            <Route path="/roadmap/:monthId/:weekId" element={<RoadmapWeekPage />} />
            <Route path="/today" element={<TodayPage />} />
            <Route path="/progress" element={<ProgressPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/notes" element={<NotesPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <MobileNav />
      </div>
    </div>
  )
}
