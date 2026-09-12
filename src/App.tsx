import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import HomePage from './pages/HomePage'
import ModulePage from './pages/ModulePage'
import LessonPage from './pages/LessonPage'
import NotFoundPage from './pages/NotFoundPage'
import { useApp } from './context/AppContext'

const MOBILE_BREAKPOINT = 880

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { sidebarCollapsed, toggleSidebarCollapsed } = useApp()
  const location = useLocation()

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const handleMenuClick = () => {
    if (window.innerWidth <= MOBILE_BREAKPOINT) setMobileOpen((s) => !s)
    else toggleSidebarCollapsed()
  }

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
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
