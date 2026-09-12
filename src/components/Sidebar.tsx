import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { t } from '../data/ui'

export default function Sidebar({
  mobileOpen,
  desktopCollapsed,
  onNavigate,
}: {
  mobileOpen: boolean
  desktopCollapsed: boolean
  onNavigate?: () => void
}) {
  const { lang, modules, isDone, moduleProgress } = useApp()
  const location = useLocation()
  const navigate = useNavigate()
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({})

  const activeModuleId =
    location.pathname.startsWith('/module/') || location.pathname.startsWith('/lesson/')
      ? decodeURIComponent(location.pathname.split('/')[2] || '')
      : null

  const activeLessonId = location.pathname.startsWith('/lesson/')
    ? decodeURIComponent(location.pathname.split('/')[3] || '')
    : null

  useEffect(() => {
    if (activeModuleId) {
      setOpenModules((prev) => ({ ...prev, [activeModuleId]: true }))
    }
  }, [activeModuleId])

  const toggle = (id: string) => {
    setOpenModules((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const go = (path: string) => {
    navigate(path)
    onNavigate?.()
  }

  return (
    <aside className={`sidebar${mobileOpen ? ' mobile-open' : ''}${desktopCollapsed ? ' desktop-collapsed' : ''}`}>
      <Link to="/" className="brand" onClick={() => onNavigate?.()}>
        <img className="logo" src="/favicon.svg" alt="" width={34} height={34} />
        <span>{t(lang, 'siteName')}</span>
      </Link>
      <div className="nav-scroll">
        {modules.map((m) => {
          const isOpen = !!openModules[m.id]
          const pct = moduleProgress(m)
          return (
            <div className={`nav-module${isOpen ? ' open' : ''}`} key={m.id}>
              <button className="nav-module-btn" onClick={() => toggle(m.id)}>
                <span className="icon">{m.icon || '📘'}</span>
                <span>{m.title[lang] || m.title.uz}</span>
                <span className="nav-module-progress">{pct}%</span>
                <span className="chev">&#9656;</span>
              </button>
              <div className="nav-lessons">
                {m.lessons.map((l) => {
                  const active = activeModuleId === m.id && activeLessonId === l.id
                  const done = isDone(l.id)
                  return (
                    <button
                      key={l.id}
                      className={`nav-lesson${active ? ' active' : ''}${done ? ' done' : ''}`}
                      onClick={() => go(`/lesson/${m.id}/${l.id}`)}
                    >
                      <span className="dot"></span>
                      <span>{l.title[lang] || l.title.uz}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </aside>
  )
}
