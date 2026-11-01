import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { useRoadmap } from '../context/RoadmapContext'
import { lessonPath } from '../data/modules'
import { getWeekNumber } from '../data/roadmap'
import { t } from '../data/ui'
import type { UIKey } from '../data/ui'

const ROADMAP_LINKS: { to: string; key: UIKey; glyph: string }[] = [
  { to: '/roadmap', key: 'rmDashboard', glyph: '◫' },
  { to: '/today', key: 'rmToday', glyph: '◉' },
  { to: '/progress', key: 'rmProgressNav', glyph: '◔' },
  { to: '/resources', key: 'rmResourcesNav', glyph: '❏' },
  { to: '/projects', key: 'rmProjectsNav', glyph: '▤' },
  { to: '/notes', key: 'rmNotesNav', glyph: '✎' },
]

export default function Sidebar({
  mobileOpen,
  desktopCollapsed,
  onNavigate,
}: {
  mobileOpen: boolean
  desktopCollapsed: boolean
  onNavigate?: () => void
}) {
  const { lang, modules, mathModules, isDone, moduleProgress } = useApp()
  const { months, monthProgress, currentWeek } = useRoadmap()
  const location = useLocation()
  const navigate = useNavigate()
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({})
  const [openMonths, setOpenMonths] = useState<Record<string, boolean>>({})

  const isMathPath = location.pathname.startsWith('/math/')
  const activeModuleId =
    location.pathname.startsWith('/module/') || location.pathname.startsWith('/lesson/') || isMathPath
      ? decodeURIComponent(location.pathname.split('/')[2] || '')
      : null

  const activeLessonId =
    location.pathname.startsWith('/lesson/') || isMathPath
      ? decodeURIComponent(location.pathname.split('/')[3] || '')
      : null

  const isRoadmapPath = location.pathname.startsWith('/roadmap/')
  const activeMonthId = isRoadmapPath ? decodeURIComponent(location.pathname.split('/')[2] || '') : null
  const activeWeekId = isRoadmapPath ? decodeURIComponent(location.pathname.split('/')[3] || '') : null

  useEffect(() => {
    if (activeModuleId) {
      setOpenModules((prev) => ({ ...prev, [activeModuleId]: true }))
    }
  }, [activeModuleId])

  const toggle = (id: string) => {
    setOpenModules((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  // The month tree derives its open state during render — the month you are
  // currently in is expanded unless you have explicitly toggled it.
  const isMonthOpen = (id: string) => openMonths[id] ?? id === activeMonthId

  const toggleMonth = (id: string) => {
    setOpenMonths((prev) => ({ ...prev, [id]: !(prev[id] ?? id === activeMonthId) }))
  }

  const go = (path: string) => {
    navigate(path)
    onNavigate?.()
  }

  const renderModuleTree = (list: typeof modules, track: 'cs' | 'math') =>
    list.map((m) => {
      const isOpen = !!openModules[m.id]
      const pct = moduleProgress(m)
      return (
        <div className={`nav-module${isOpen ? ' open' : ''}`} key={m.id}>
          <button className="nav-module-btn" onClick={() => toggle(m.id)}>
            <span className={`icon${track === 'math' ? ' sm-glyph' : ''}`}>{m.icon || '📘'}</span>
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
                  onClick={() => go(lessonPath(track, m.id, l.id))}
                >
                  <span className="dot"></span>
                  <span>{l.title[lang] || l.title.uz}</span>
                </button>
              )
            })}
          </div>
        </div>
      )
    })

  return (
    <aside className={`sidebar${mobileOpen ? ' mobile-open' : ''}${desktopCollapsed ? ' desktop-collapsed' : ''}`}>
      <Link to="/" className="brand" onClick={() => onNavigate?.()}>
        <img className="logo" src="/favicon.svg" alt="" width={34} height={34} />
        <span>{t(lang, 'siteName')}</span>
      </Link>
      <div className="nav-scroll">
        <h2 className="nav-section-label">{t(lang, 'rmModulesSection')}</h2>
        {renderModuleTree(modules, 'cs')}

        {/* ---- Statistical Theory & Mathematics: its own lesson track ---- */}
        <div className="nav-divider" role="separator"></div>
        <h2 className="nav-section-label">
          {t(lang, 'smSection')}
          <span className="nav-section-note">{t(lang, 'smSectionNote')}</span>
        </h2>
        <nav className="nav-links" aria-label={t(lang, 'smSection')}>
          <NavLink
            to="/math"
            end
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            onClick={() => onNavigate?.()}
          >
            <span className="icon" aria-hidden="true">
              Σ
            </span>
            <span>{lang === 'uz' ? "Bo'lim paneli" : 'Section overview'}</span>
          </NavLink>
        </nav>
        {renderModuleTree(mathModules, 'math')}

        {/* ---- Part 2: the 24-month roadmap, deliberately kept a separate tree ---- */}
        <div className="nav-divider" role="separator"></div>
        <h2 className="nav-section-label roadmap">
          {t(lang, 'rmSection')}
          <span className="nav-section-note">{t(lang, 'rmSectionNote')}</span>
        </h2>
        <nav className="nav-links" aria-label={t(lang, 'rmSection')}>
          {ROADMAP_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              onClick={() => onNavigate?.()}
            >
              <span className="icon" aria-hidden="true">
                {link.glyph}
              </span>
              <span>{t(lang, link.key)}</span>
            </NavLink>
          ))}
        </nav>

        <div className="nav-subhead">{t(lang, 'rmMonthsNav')}</div>
        {months.map((m) => {
          const isOpen = isMonthOpen(m.id)
          const pct = monthProgress(m)
          return (
            <div className={`nav-module${isOpen ? ' open' : ''}`} key={m.id}>
              <button className="nav-module-btn" onClick={() => toggleMonth(m.id)}>
                <span className="icon num">{String(m.order).padStart(2, '0')}</span>
                <span>{m.title[lang] || m.title.uz}</span>
                <span className="nav-module-progress">{pct}%</span>
                <span className="chev">&#9656;</span>
              </button>
              <div className="nav-lessons">
                <button
                  className={`nav-lesson${activeMonthId === m.id && !activeWeekId ? ' active' : ''}`}
                  onClick={() => go(`/roadmap/${m.id}`)}
                >
                  <span className="dot"></span>
                  <span>{t(lang, 'rmDashboard')}</span>
                </button>
                {m.weeks.map((w) => {
                  const active = activeWeekId === w.id
                  const isCurrent = currentWeek?.id === w.id
                  return (
                    <button
                      key={w.id}
                      className={`nav-lesson${active ? ' active' : ''}${isCurrent ? ' current' : ''}`}
                      onClick={() => go(`/roadmap/${m.id}/${w.id}`)}
                    >
                      <span className="dot"></span>
                      <span>
                        {t(lang, 'rmWeek')} {getWeekNumber(w.id)} &middot; {w.title[lang] || w.title.uz}
                      </span>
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
