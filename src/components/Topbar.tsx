import { useCallback, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { useRoadmap } from '../context/RoadmapContext'
import { getRoadmapMonth, getRoadmapWeek, getWeekNumber } from '../data/roadmap'
import { t } from '../data/ui'
import type { UIKey } from '../data/ui'
import type { Lang, Theme } from '../types'

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.userAgent)
const MOD = isMac ? '⌘' : 'Ctrl+'
const SHIFT = isMac ? '⇧' : 'Shift+'

const THEME_ICON: Record<Theme, string> = {
  system: '🖥️',
  light: '☀️',
  dark: '🌙',
}

function useFullscreen() {
  const [isFullscreen, setIsFullscreen] = useState(!!document.fullscreenElement)
  const supported = typeof document.documentElement.requestFullscreen === 'function'

  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const toggle = useCallback(() => {
    if (!supported) return
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {})
    } else {
      document.documentElement.requestFullscreen().catch(() => {})
    }
  }, [supported])

  return { isFullscreen, supported, toggle }
}

export default function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  const { lang, setLang, theme, setTheme, getModule, getLessonRef, overallProgress } = useApp()
  const { overallProgress: roadmapProgress } = useRoadmap()
  const location = useLocation()
  const fullscreen = useFullscreen()

  /* Routes owned by Part 2 — the topbar reports roadmap progress on these so the
   * pill never mixes the two tracking systems. */
  const ROADMAP_ROOTS: Record<string, UIKey> = {
    roadmap: 'rmSection',
    today: 'rmToday',
    progress: 'rmProgressNav',
    resources: 'rmResourcesNav',
    projects: 'rmProjectsNav',
    notes: 'rmNotesNav',
  }

  let title = t(lang, 'siteName')
  const parts = location.pathname.split('/').filter(Boolean)
  const isRoadmap = !!parts[0] && parts[0] in ROADMAP_ROOTS

  if (parts[0] === 'module' && parts[1]) {
    const m = getModule(decodeURIComponent(parts[1]))
    if (m) title = m.title[lang] || m.title.uz
  } else if (parts[0] === 'lesson' && parts[1] && parts[2]) {
    const found = getLessonRef(decodeURIComponent(parts[1]), decodeURIComponent(parts[2]))
    if (found) title = found.lesson.title[lang] || found.lesson.title.uz
  } else if (isRoadmap) {
    title = t(lang, ROADMAP_ROOTS[parts[0]])
    if (parts[0] === 'roadmap' && parts[1]) {
      const month = getRoadmapMonth(decodeURIComponent(parts[1]))
      if (month) {
        title = month.title[lang] || month.title.uz
        if (parts[2]) {
          const week = getRoadmapWeek(month.id, decodeURIComponent(parts[2]))
          if (week) {
            title = `${t(lang, 'rmWeek')} ${getWeekNumber(week.id)} · ${week.title[lang] || week.title.uz}`
          }
        }
      }
    }
  }

  const pct = isRoadmap ? roadmapProgress : overallProgress
  const progressLabel = isRoadmap ? t(lang, 'rmSection') : t(lang, 'progressLabel')
  const themeOrder: Theme[] = ['system', 'light', 'dark']

  useEffect(() => {
    document.title = title === t(lang, 'siteName') ? title : `${title} — ${t(lang, 'siteName')}`
  }, [title, lang])

  const toggleFullscreen = fullscreen.toggle
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || !e.shiftKey || e.altKey) return
      const key = e.key.toLowerCase()
      if (key === 's') {
        e.preventDefault()
        setLang(lang === 'uz' ? 'en' : 'uz')
      } else if (key === 'f') {
        e.preventDefault()
        toggleFullscreen()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lang, setLang, toggleFullscreen])

  return (
    <div className="topbar">
      <button
        className="menu-btn"
        onClick={onMenuClick}
        aria-label="Sidebar"
        title={`Sidebar (${MOD}B)`}
      >
        &#9776;
      </button>
      <div className="topbar-title">{title}</div>
      <div className="progress-pill">
        <span>
          {progressLabel}: {pct}%
        </span>
        <span className="bar">
          <span style={{ width: `${pct}%` }}></span>
        </span>
      </div>
      <select
        className="lang-select"
        value={lang}
        onChange={(e) => setLang(e.target.value as Lang)}
        aria-label={t(lang, 'languageLabel')}
        title={`${t(lang, 'languageLabel')} (${MOD}${SHIFT}S)`}
      >
        <option value="uz">UZ</option>
        <option value="en">EN</option>
      </select>
      <div className="theme-toggle">
        {themeOrder.map((th) => (
          <button
            key={th}
            className={theme === th ? 'active' : ''}
            onClick={() => setTheme(th)}
            aria-label={th}
            title={th}
          >
            {THEME_ICON[th]}
          </button>
        ))}
      </div>
      {fullscreen.supported && (
        <button
          className={`fullscreen-btn${fullscreen.isFullscreen ? ' active' : ''}`}
          onClick={fullscreen.toggle}
          aria-label={t(lang, fullscreen.isFullscreen ? 'fullscreenExit' : 'fullscreenEnter')}
          title={`${t(lang, fullscreen.isFullscreen ? 'fullscreenExit' : 'fullscreenEnter')} (${MOD}${SHIFT}F)`}
        >
          {'⛶'}
        </button>
      )}
    </div>
  )
}
