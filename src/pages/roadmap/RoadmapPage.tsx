import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { useRoadmap } from '../../context/RoadmapContext'
import { getRoadmapProjects, getWeekNumber } from '../../data/roadmap'
import { generateWeekTasks, weekEstimatedMinutes } from '../../data/roadmap/tasks'
import { t } from '../../data/ui'
import {
  completedByType,
  formatMinutes,
  nextMilestone,
  type StatusMap,
} from '../../utils/roadmapProgress'
import type { RoadmapMonth } from '../../types'

function monthTaskCount(month: RoadmapMonth): number {
  return month.weeks.reduce((n, w) => n + generateWeekTasks(w).length, 0)
}

function monthCompletedMinutes(month: RoadmapMonth, statuses: StatusMap): number {
  return month.weeks.reduce(
    (sum, w) =>
      sum +
      generateWeekTasks(w).reduce(
        (s, task) => (statuses[task.id] === 'completed' ? s + task.estimatedMinutes : s),
        0,
      ),
    0,
  )
}

export default function RoadmapPage() {
  const { lang } = useApp()
  const navigate = useNavigate()
  const {
    months,
    statuses,
    overallProgress,
    monthProgress,
    currentMonth,
    currentWeek,
    todayTasks,
    streak,
    totalStudyMinutes,
    completedProjects,
  } = useRoadmap()

  const exercises = completedByType(months, statuses, 'exercise')
  const totalProjects = getRoadmapProjects().length
  const milestone = nextMilestone(months, statuses)
  const preview = todayTasks.slice(0, 4)

  const stats = [
    { label: t(lang, 'rmOverall'), value: `${overallProgress}%` },
    {
      label: t(lang, 'rmCurrentMonth'),
      value: currentMonth ? `${t(lang, 'rmMonth')} ${currentMonth.order}` : '—',
      note: currentMonth ? currentMonth.title[lang] || currentMonth.title.uz : undefined,
    },
    {
      label: t(lang, 'rmCurrentWeek'),
      value: currentWeek ? `${t(lang, 'rmWeek')} ${getWeekNumber(currentWeek.id)}` : '—',
      note: currentWeek ? currentWeek.title[lang] || currentWeek.title.uz : undefined,
    },
    { label: t(lang, 'rmStreak'), value: `${streak} ${t(lang, 'rmDaysShort')}` },
    { label: t(lang, 'rmStudyHours'), value: formatMinutes(totalStudyMinutes) },
    { label: t(lang, 'rmExercisesDone'), value: String(exercises) },
    { label: t(lang, 'rmProjectsDone'), value: `${completedProjects} / ${totalProjects}` },
    {
      label: t(lang, 'rmNextMilestone'),
      value: milestone ? milestone.title[lang] || milestone.title.uz : '—',
      small: true,
    },
  ]

  return (
    <div>
      <header className="hero">
        <span className="section-tag">{t(lang, 'rmSectionNote')}</span>
        <h1>{t(lang, 'rmHeroTitle')}</h1>
        <p>{t(lang, 'rmHeroText')}</p>
        <div className="mini-bar hero-bar">
          <span style={{ width: `${overallProgress}%` }}></span>
        </div>
      </header>

      <section className="stat-grid" aria-label={t(lang, 'rmDashboard')}>
        {stats.map((s) => (
          <div className="stat-card" key={s.label}>
            <span className="stat-label">{s.label}</span>
            <strong className={`stat-value${s.small ? ' small' : ''}`}>{s.value}</strong>
            {s.note && <span className="stat-note">{s.note}</span>}
          </div>
        ))}
      </section>

      <section className="panel today-preview" aria-labelledby="today-preview-h">
        <div className="panel-head">
          <h2 id="today-preview-h">{t(lang, 'rmTodayTask')}</h2>
          <Link className="btn-primary" to="/today">
            {t(lang, 'rmStart')}
          </Link>
        </div>
        {preview.length ? (
          <ul className="plain-list">
            {preview.map((task) => (
              <li key={task.id}>
                <span className="task-type">{task.type}</span> {task.title[lang] || task.title.uz}
                <span className="task-time">{task.estimatedMinutes} min</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">{currentWeek ? t(lang, 'rmAllDone') : t(lang, 'rmNoCurrentWeek')}</p>
        )}
      </section>

      <h2 className="section-heading">{t(lang, 'rmMonthsNav')}</h2>
      <div className="month-grid">
        {months.map((m) => {
          const pct = monthProgress(m)
          const tasks = monthTaskCount(m)
          const done = formatMinutes(monthCompletedMinutes(m, statuses))
          const isCurrent = currentMonth?.id === m.id
          return (
            <article className={`month-card${isCurrent ? ' current' : ''}`} key={m.id}>
              <div className="month-card-top">
                <span className="month-num">
                  {t(lang, 'rmMonth')} {String(m.order).padStart(2, '0')}
                </span>
                {pct === 100 && <span className="badge done">✓</span>}
              </div>
              <h3>
                <Link to={`/roadmap/${m.id}`}>{m.title[lang] || m.title.uz}</Link>
              </h3>
              <div className="mini-bar">
                <span style={{ width: `${pct}%` }}></span>
              </div>
              <div className="month-meta">
                <span>{pct}%</span>
                <span>
                  {m.weeks.length} {t(lang, 'rmWeeksWord')}
                </span>
                <span>
                  {tasks} {t(lang, 'rmTasksWord')}
                </span>
                <span>{done}</span>
              </div>
              <button
                type="button"
                className="btn-ghost full"
                onClick={() => navigate(`/roadmap/${m.id}`)}
              >
                {t(lang, 'rmContinue')}
              </button>
            </article>
          )
        })}
      </div>
      <p className="footer-note">
        {t(lang, 'rmSection')} &middot;{' '}
        {months.reduce((n, m) => n + m.weeks.length, 0)} {t(lang, 'rmWeeksWord')} &middot;{' '}
        {formatMinutes(months.reduce((n, m) => n + m.weeks.reduce((s, w) => s + weekEstimatedMinutes(w), 0), 0))}
      </p>
    </div>
  )
}
