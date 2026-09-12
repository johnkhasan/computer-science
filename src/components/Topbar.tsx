import { useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { t } from '../data/ui'

export default function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  const { lang, setLang, getModule, getLessonRef, overallProgress } = useApp()
  const location = useLocation()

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

  return (
    <div className="topbar">
      <button className="menu-btn" onClick={onMenuClick} aria-label="menu">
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
    </div>
  )
}
