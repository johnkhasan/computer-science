import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { t } from '../data/ui'
import type { Theme } from '../types'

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

  const toggle = () => {
    if (!supported) return
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {})
    } else {
      document.documentElement.requestFullscreen().catch(() => {})
    }
  }

  return { isFullscreen, supported, toggle }
}

export default function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  const { lang, setLang, theme, setTheme, getModule, getLessonRef, overallProgress } = useApp()
  const location = useLocation()
  const fullscreen = useFullscreen()

  let title = t(lang, 'siteName')
  const parts = location.pathname.split('/').filter(Boolean)
  if (parts[0] === 'module' && parts[1]) {
    const m = getModule(decodeURIComponent(parts[1]))
    if (m) title = m.title[lang] || m.title.uz
  } else if (parts[0] === 'lesson' && parts[1] && parts[2]) {
    const found = getLessonRef(decodeURIComponent(parts[1]), decodeURIComponent(parts[2]))
    if (found) title = found.lesson.title[lang] || found.lesson.title.uz
  }

  const pct = overallProgress
  const themeOrder: Theme[] = ['system', 'light', 'dark']

  useEffect(() => {
    document.title = title === t(lang, 'siteName') ? title : `${title} — ${t(lang, 'siteName')}`
  }, [title, lang])

  return (
    <div className="topbar">
      <button className="menu-btn" onClick={onMenuClick} aria-label="Sidebar">
        &#9776;
      </button>
      <div className="topbar-title">{title}</div>
      <div className="progress-pill">
        <span>
          {t(lang, 'progressLabel')}: {pct}%
        </span>
        <span className="bar">
          <span style={{ width: `${pct}%` }}></span>
        </span>
      </div>
      <div className="lang-toggle">
        <button className={lang === 'uz' ? 'active' : ''} onClick={() => setLang('uz')}>
          UZ
        </button>
        <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>
          EN
        </button>
      </div>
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
          aria-label="Fullscreen"
          title={fullscreen.isFullscreen ? "To'liq ekrandan chiqish" : "To'liq ekran"}
        >
          {'⛶'}
        </button>
      )}
    </div>
  )
}
