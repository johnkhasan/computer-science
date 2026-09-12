import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { useRoadmap } from '../../context/RoadmapContext'
import { getRoadmapWeekById, getWeekNumber } from '../../data/roadmap'
import { t } from '../../data/ui'

export default function NotesPage() {
  const { lang } = useApp()
  const { notes } = useRoadmap()
  const [query, setQuery] = useState('')

  const entries = useMemo(() => {
    const q = query.trim().toLowerCase()
    return Object.entries(notes)
      .map(([weekId, text]) => ({ weekId, text, week: getRoadmapWeekById(weekId) }))
      .filter((e) => !!e.week)
      .filter((e) => {
        if (!q) return true
        const title = (e.week!.title[lang] || e.week!.title.uz).toLowerCase()
        return e.text.toLowerCase().includes(q) || title.includes(q)
      })
      .sort((a, b) => getWeekNumber(a.weekId) - getWeekNumber(b.weekId))
  }, [notes, query, lang])

  return (
    <div>
      <header className="hero">
        <span className="section-tag">{t(lang, 'rmSection')}</span>
        <h1>{t(lang, 'rmNotesNav')}</h1>
        <input
          className="search-input"
          type="search"
          value={query}
          placeholder={t(lang, 'rmSearchPlaceholder')}
          aria-label={t(lang, 'rmSearchPlaceholder')}
          onChange={(e) => setQuery(e.target.value)}
        />
      </header>

      {entries.length ? (
        <ul className="notes-list">
          {entries.map(({ weekId, text, week }) => (
            <li className="note-card" key={weekId}>
              <div className="panel-head">
                <h2>
                  <Link to={`/roadmap/${week!.monthId}/${weekId}`}>
                    {t(lang, 'rmWeek')} {getWeekNumber(weekId)} &middot;{' '}
                    {week!.title[lang] || week!.title.uz}
                  </Link>
                </h2>
                <Link className="btn-ghost" to={`/roadmap/${week!.monthId}/${weekId}`}>
                  {t(lang, 'rmOpenWeek')}
                </Link>
              </div>
              <p className="note-excerpt">
                {text.length > 320 ? `${text.slice(0, 320)}…` : text}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted">{t(lang, 'rmNotesEmpty')}</p>
      )}
    </div>
  )
}
