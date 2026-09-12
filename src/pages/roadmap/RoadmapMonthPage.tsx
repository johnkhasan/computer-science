import { Link, useParams } from 'react-router-dom'
import MonthCheckpointForm from '../../components/roadmap/MonthCheckpoint'
import { useApp } from '../../context/AppContext'
import { useRoadmap } from '../../context/RoadmapContext'
import { getRoadmapMonth, getWeekNumber } from '../../data/roadmap'
import { generateWeekTasks, taskTypeLabel, weekEstimatedMinutes } from '../../data/roadmap/tasks'
import { t } from '../../data/ui'
import { formatMinutes, type StatusMap } from '../../utils/roadmapProgress'
import type { RoadmapTaskType, RoadmapWeek } from '../../types'

/** Per-type checklist for the week card (spec §12): a type is ticked when every
 * task of that type in the week is completed. */
function typeChecklist(week: RoadmapWeek, statuses: StatusMap) {
  const tasks = generateWeekTasks(week)
  const types = [...new Set(tasks.map((x) => x.type))] as RoadmapTaskType[]
  return types.map((type) => {
    const ofType = tasks.filter((x) => x.type === type)
    return { type, done: ofType.every((x) => statuses[x.id] === 'completed') }
  })
}

export default function RoadmapMonthPage() {
  const { monthId = '' } = useParams()
  const { lang } = useApp()
  const {
    statuses,
    weekProgress,
    monthProgress,
    monthlyCheckpoints,
    setMonthlyCheckpoint,
    clearMonthlyCheckpoint,
  } = useRoadmap()

  const month = getRoadmapMonth(monthId)
  const saved = month ? monthlyCheckpoints[month.id] : undefined

  if (!month) {
    return (
      <div>
        <p>{t(lang, 'rmNotFound')}</p>
        <Link to="/roadmap">{t(lang, 'rmBackToRoadmap')}</Link>
      </div>
    )
  }

  const pct = monthProgress(month)

  return (
    <div>
      <nav className="breadcrumb">
        <Link to="/roadmap">{t(lang, 'rmSection')}</Link> &rsaquo; {t(lang, 'rmMonth')} {month.order}
      </nav>

      <header className="lesson-header">
        <span className="section-tag">
          {t(lang, 'rmMonth')} {String(month.order).padStart(2, '0')}
        </span>
        <h1>{month.title[lang] || month.title.uz}</h1>
        <p className="muted">
          <strong>{t(lang, 'rmGoal')}:</strong> {month.goal[lang] || month.goal.uz}
        </p>
        <div className="mini-bar hero-bar">
          <span style={{ width: `${pct}%` }}></span>
        </div>
        <p className="muted small">
          {pct}% &middot; {month.weeks.length} {t(lang, 'rmWeeksWord')} &middot;{' '}
          {formatMinutes(month.weeks.reduce((s, w) => s + weekEstimatedMinutes(w), 0))}
        </p>
      </header>

      <div className="week-grid">
        {month.weeks.map((week) => {
          const wp = weekProgress(week)
          return (
            <article className="week-card" key={week.id}>
              <span className="month-num">
                {t(lang, 'rmWeek')} {getWeekNumber(week.id)}
              </span>
              <h3>
                <Link to={`/roadmap/${month.id}/${week.id}`}>{week.title[lang] || week.title.uz}</Link>
              </h3>
              <div className="mini-bar">
                <span style={{ width: `${wp}%` }}></span>
              </div>
              <ul className="type-checklist">
                {typeChecklist(week, statuses).map(({ type, done }) => (
                  <li key={type} className={done ? 'done' : ''}>
                    <span aria-hidden="true">{done ? '✓' : '□'}</span>{' '}
                    {taskTypeLabel(type)[lang] || taskTypeLabel(type).uz}
                  </li>
                ))}
              </ul>
              <div className="month-meta">
                <span>{wp}%</span>
                <span>{formatMinutes(weekEstimatedMinutes(week))}</span>
                {week.project && <span className="badge">{t(lang, 'rmProjectLabel')}</span>}
              </div>
            </article>
          )
        })}
      </div>

      {month.book && (
        <section className="panel">
          <h2>{t(lang, 'rmMonthBook')}</h2>
          <a className="resource-row" href={month.book.url} target="_blank" rel="noreferrer noopener">
            <span className="resource-title">{month.book.title}</span>
            <span className={`tag ${month.book.free ? 'free' : 'paid'}`}>
              {month.book.free ? t(lang, 'rmFree') : t(lang, 'rmPaid')}
            </span>
          </a>
          {month.book.description && (
            <p className="muted small">{month.book.description[lang] || month.book.description.uz}</p>
          )}
        </section>
      )}

      {month.weeks.some((w) => w.project) && (
        <section className="panel">
          <h2>{t(lang, 'rmProjectLabel')}</h2>
          {month.weeks
            .filter((w) => w.project)
            .map((w) => (
              <div key={w.id} className="project-inline">
                <h3>{w.project!.title[lang] || w.project!.title.uz}</h3>
                {w.project!.technologies.length > 0 && (
                  <p className="chips">
                    {w.project!.technologies.map((tech) => (
                      <span className="chip" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </p>
                )}
                <ul className="req-list">
                  {w.project!.requirements.map((r, i) => (
                    <li key={i}>{r.label[lang] || r.label.uz}</li>
                  ))}
                </ul>
                <Link className="btn-ghost" to={`/roadmap/${month.id}/${w.id}`}>
                  {t(lang, 'rmOpenWeek')}
                </Link>
              </div>
            ))}
        </section>
      )}

      {month.checkpointItems && month.checkpointItems.length > 0 && (
        <section className="panel">
          <h2>{t(lang, 'rmCheckpointExplain')}</h2>
          <ul className="req-list">
            {month.checkpointItems.map((item, i) => (
              <li key={i}>{item[lang] || item.uz}</li>
            ))}
          </ul>
        </section>
      )}

      <MonthCheckpointForm
        key={month.id}
        lang={lang}
        saved={saved}
        onSave={(scores) => setMonthlyCheckpoint(month.id, scores)}
        onClear={() => clearMonthlyCheckpoint(month.id)}
      />
    </div>
  )
}
