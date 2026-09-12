import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { getAllRoadmapResources } from '../../data/roadmap'
import { t } from '../../data/ui'

const GROUPS = [
  { type: 'course', key: 'rmCourses' },
  { type: 'book', key: 'rmBooks' },
  { type: 'tool', key: 'rmTools' },
  { type: 'documentation', key: 'rmDocs' },
] as const

export default function ResourcesPage() {
  const { lang } = useApp()
  const [query, setQuery] = useState('')
  const all = useMemo(() => getAllRoadmapResources(), [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return all
    return all.filter((r) => r.title.toLowerCase().includes(q))
  }, [all, query])

  return (
    <div>
      <header className="hero">
        <span className="section-tag">{t(lang, 'rmSection')}</span>
        <h1>{t(lang, 'rmResourcesNav')}</h1>
        <p className="muted">
          {all.length} &middot; {t(lang, 'rmSectionNote')}
        </p>
        <input
          className="search-input"
          type="search"
          value={query}
          placeholder={t(lang, 'rmSearchPlaceholder')}
          aria-label={t(lang, 'rmSearchPlaceholder')}
          onChange={(e) => setQuery(e.target.value)}
        />
      </header>

      {GROUPS.map((group) => {
        const items = filtered.filter((r) => r.type === group.type)
        if (!items.length) return null
        return (
          <section className="panel" key={group.type} aria-labelledby={`res-${group.type}`}>
            <h2 id={`res-${group.type}`}>{t(lang, group.key)}</h2>
            <ul className="resource-list">
              {items.map((r) => (
                <li key={r.url}>
                  <a className="resource-row" href={r.url} target="_blank" rel="noreferrer noopener">
                    <span className="resource-title">{r.title}</span>
                    <span className={`tag ${r.free ? 'free' : 'paid'}`}>
                      {r.free ? t(lang, 'rmFree') : t(lang, 'rmPaid')}
                    </span>
                  </a>
                  {r.description && (
                    <p className="muted small">{r.description[lang] || r.description.uz}</p>
                  )}
                  {r.weeks.length > 0 && (
                    <p className="muted small week-refs">
                      {t(lang, 'rmRelatedWeeks')}:{' '}
                      {r.weeks.slice(0, 8).map((w, i) => (
                        <span key={w.weekId}>
                          {i > 0 && ', '}
                          <Link to={`/roadmap/${w.monthId}/${w.weekId}`}>
                            {t(lang, 'rmWeek')} {w.number}
                          </Link>
                        </span>
                      ))}
                      {r.weeks.length > 8 && ` +${r.weeks.length - 8}`}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
