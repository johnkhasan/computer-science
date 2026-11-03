import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { useRoadmap } from '../context/RoadmapContext'
import { lessonPath, trackOfPath, type Track } from '../data/modules'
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

const TABS: { track: Track; key: UIKey }[] = [
  { track: 'cs', key: 'tabCs' },
  { track: 'math', key: 'tabMath' },
  { track: 'ds', key: 'tabDs' },
]

const MATH_PHASES: Record<number, { uz: string; en: string }> = {
  1: { uz: '1 · Poydevor', en: '1 · Foundations' },
  2: { uz: '2 · Asosiy mavzular', en: '2 · Core topics' },
  3: { uz: '3 · Statistika uchun', en: '3 · For statistics' },
}

const DS_PHASES: Record<number, { uz: string; en: string }> = {
  1: { uz: 'R', en: 'R' },
  2: { uz: 'Python', en: 'Python' },
  3: { uz: "Ma'lumotlarni boshqarish", en: 'Data management' },
}

export default function Sidebar({
  mobileOpen,
  desktopCollapsed,
  onNavigate,
}: {
  mobileOpen: boolean
  desktopCollapsed: boolean
  onNavigate?: () => void
}) {
  const { lang, modules, mathModules, dsModules, isDone, moduleProgress } = useApp()
  const { months, monthProgress, currentWeek } = useRoadmap()
  const location = useLocation()
  const navigate = useNavigate()
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({})
  const [openMonths, setOpenMonths] = useState<Record<string, boolean>>({})

  // The sidebar is split into three tabs, one per lesson track. The tab
  // follows the URL, but the learner can peek at another tab without leaving
  // the page; the next navigation snaps it back to the page's own track.
  const pathTrack = trackOfPath(location.pathname)
  const [tabState, setTabState] = useState<{ path: string; tab: Track }>({
    path: location.pathname,
    tab: pathTrack,
  })
  const tab = tabState.path === location.pathname ? tabState.tab : pathTrack
  const setTab = (next: Track) => setTabState({ path: location.pathname, tab: next })

  const isTrackLessonPath = /^\/(math|ds)\/[^/]+/.test(location.pathname)
  const activeModuleId =
    location.pathname.startsWith('/module/') || location.pathname.startsWith('/lesson/') || isTrackLessonPath
      ? decodeURIComponent(location.pathname.split('/')[2] || '')
      : null

  const activeLessonId =
    location.pathname.startsWith('/lesson/') || isTrackLessonPath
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

  const renderModuleTree = (list: typeof modules, track: Track) =>
    list.map((m) => {
      const isOpen = !!openModules[m.id]
      const pct = moduleProgress(m)
      return (
        <div className={`nav-module${isOpen ? ' open' : ''}`} key={m.id}>
          <button className="nav-module-btn" onClick={() => toggle(m.id)}>
            <span className={`icon${track !== 'cs' ? ' sm-glyph' : ''}`}>{m.icon || '📘'}</span>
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

  const renderTrackSection = (
    track: Track,
    titleKey: UIKey,
    noteKey: UIKey,
    home: string,
    glyph: string,
    list: typeof modules,
    phases: Record<number, { uz: string; en: string }>,
  ) => {
    const groups = [...new Set(list.map((m) => m.phase ?? 0))]
    return (
      <>
        <h2 className="nav-section-label">
          {t(lang, titleKey)}
          <span className="nav-section-note">{t(lang, noteKey)}</span>
        </h2>
        <nav className="nav-links" aria-label={t(lang, titleKey)}>
          <NavLink
            to={home}
            end
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            onClick={() => onNavigate?.()}
          >
            <span className="icon" aria-hidden="true">
              {glyph}
            </span>
            <span>{t(lang, 'sectionOverview')}</span>
          </NavLink>
        </nav>
        {groups.map((g) => (
          <div key={g}>
            {phases[g] && <div className="nav-subhead">{phases[g][lang]}</div>}
            {renderModuleTree(
              list.filter((m) => (m.phase ?? 0) === g),
              track,
            )}
          </div>
        ))}
      </>
    )
  }

  return (
    <aside className={`sidebar${mobileOpen ? ' mobile-open' : ''}${desktopCollapsed ? ' desktop-collapsed' : ''}`}>
      <Link to="/" className="brand" onClick={() => onNavigate?.()}>
        <img className="logo" src="/favicon.svg" alt="" width={34} height={34} />
        <span>{t(lang, 'siteName')}</span>
      </Link>
      <div className="nav-tabs" role="tablist" aria-label={t(lang, 'siteName')}>
        {TABS.map((tb) => (
          <button
            key={tb.track}
            role="tab"
            aria-selected={tab === tb.track}
            className={`nav-tab${tab === tb.track ? ' active' : ''}`}
            onClick={() => setTab(tb.track)}
          >
            {t(lang, tb.key)}
          </button>
        ))}
      </div>
      <div className="nav-scroll">
        {tab === 'math' &&
          renderTrackSection('math', 'smSection', 'smSectionNote', '/math', 'Σ', mathModules, MATH_PHASES)}
        {tab === 'ds' && renderTrackSection('ds', 'dsSection', 'dsSectionNote', '/ds', '⌘', dsModules, DS_PHASES)}
        {tab === 'cs' && (
          <>
            <h2 className="nav-section-label">{t(lang, 'rmModulesSection')}</h2>
            {renderModuleTree(modules, 'cs')}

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
          </>
        )}
      </div>
    </aside>
  )
}
