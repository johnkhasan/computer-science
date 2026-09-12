import { Link, useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { t } from '../data/ui.js'
import NotFoundPage from './NotFoundPage.jsx'

export default function ModulePage() {
  const { moduleId } = useParams()
  const { lang, getModule, isDone, moduleProgress } = useApp()
  const navigate = useNavigate()
  const m = getModule(moduleId)

  if (!m) return <NotFoundPage />

  const pct = moduleProgress(m)

  return (
    <div>
      <div className="breadcrumb">
        <Link to="/">{t(lang, 'home')}</Link> / {m.title[lang] || m.title.uz}
      </div>
      <div className="lesson-header">
        <h1>
          {m.icon} {m.title[lang] || m.title.uz}
        </h1>
      </div>
      {m.description && <p style={{ color: 'var(--text-dim)' }}>{m.description[lang] || m.description.uz}</p>}
      <div className="mini-bar" style={{ maxWidth: 300, margin: '14px 0' }}>
        <span style={{ width: `${pct}%` }}></span>
      </div>
      <h3 style={{ marginTop: 22 }}>{t(lang, 'lessonsInModule')}</h3>
      {(m.lessons || []).map((l, idx) => {
        const done = isDone(l.id)
        return (
          <div
            key={l.id}
            className={`lesson-list-item${done ? ' done' : ''}`}
            onClick={() => navigate(`/lesson/${m.id}/${l.id}`)}
          >
            <div className="num">{idx + 1}</div>
            <div className="title">{l.title[lang] || l.title.uz}</div>
            {done && <div className="check">&#10003;</div>}
          </div>
        )
      })}
    </div>
  )
}
