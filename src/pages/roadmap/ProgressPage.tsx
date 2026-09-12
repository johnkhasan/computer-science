import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { useRoadmap } from '../../context/RoadmapContext'
import { getRoadmapProjects } from '../../data/roadmap'
import { generateWeekTasks } from '../../data/roadmap/tasks'
import { t } from '../../data/ui'
import {
  completedByType,
  formatMinutes,
  levelFor,
  xpFor,
} from '../../utils/roadmapProgress'

/** Problem categories, spec §8. */
const CATEGORIES = [
  'Arrays',
  'Strings',
  'Hash Tables',
  'Two Pointers',
  'Sliding Window',
  'Stack',
  'Queue',
  'Linked List',
  'Binary Search',
  'Trees',
  'Graphs',
  'Heap',
  'Greedy',
  'Backtracking',
  'Dynamic Programming',
]

export default function ProgressPage() {
  const { lang } = useApp()
  const {
    months,
    statuses,
    overallProgress,
    completedTasks,
    completedProjects,
    totalStudyMinutes,
    streak,
    algorithmLog,
    addAlgorithm,
    removeAlgorithm,
    reflection,
    setReflection,
    weeklyCheckpoints,
    monthlyCheckpoints,
    completedWeeksCount,
    completedMonthsCount,
    monthComplete,
  } = useRoadmap()

  const [category, setCategory] = useState(CATEGORIES[0])
  const [draft, setDraft] = useState(reflection)

  const projects = getRoadmapProjects()
  const exercises = completedByType(months, statuses, 'exercise')
  const totalWeeks = months.reduce((n, m) => n + m.weeks.length, 0)

  const weeklyCount = Object.keys(weeklyCheckpoints).length
  const monthlyCount = Object.keys(monthlyCheckpoints).length
  const xp = xpFor(completedTasks, algorithmLog.length, completedProjects, weeklyCount, monthlyCount)
  const level = levelFor(xp)

  const byCategory = CATEGORIES.map((c) => ({
    name: c,
    count: algorithmLog.filter((a) => a.category === c).length,
  })).filter((c) => c.count > 0)

  const lastMonth = months[months.length - 1]
  const reportReady = !!lastMonth && monthComplete(lastMonth) && completedMonthsCount === months.length

  const projectDone = (weekId: string) => {
    const week = months.flatMap((m) => m.weeks).find((w) => w.id === weekId)
    if (!week) return false
    const tasks = generateWeekTasks(week).filter((x) => x.type === 'project')
    return tasks.length > 0 && tasks.every((x) => statuses[x.id] === 'completed')
  }

  const stats = [
    { label: t(lang, 'rmOverall'), value: `${overallProgress}%` },
    { label: t(lang, 'rmMonthsDone'), value: `${completedMonthsCount} / ${months.length}` },
    { label: t(lang, 'rmWeeksDone'), value: `${completedWeeksCount} / ${totalWeeks}` },
    { label: t(lang, 'rmStudyHours'), value: formatMinutes(totalStudyMinutes) },
    { label: t(lang, 'rmExercisesDone'), value: String(exercises) },
    { label: t(lang, 'rmProjectsDone'), value: `${completedProjects} / ${projects.length}` },
    { label: t(lang, 'rmTotalProblems'), value: String(algorithmLog.length) },
    { label: t(lang, 'rmStreak'), value: `${streak} ${t(lang, 'rmDaysShort')}` },
  ]

  return (
    <div>
      <header className="hero">
        <span className="section-tag">{t(lang, 'rmSection')}</span>
        <h1>{t(lang, 'rmProgressNav')}</h1>
        <div className="mini-bar hero-bar">
          <span style={{ width: `${overallProgress}%` }}></span>
        </div>
      </header>

      <section className="stat-grid" aria-label={t(lang, 'rmProgressNav')}>
        {stats.map((s) => (
          <div className="stat-card" key={s.label}>
            <span className="stat-label">{s.label}</span>
            <strong className="stat-value">{s.value}</strong>
          </div>
        ))}
      </section>

      <p className="xp-line">
        {t(lang, 'rmLevel')} {level} &middot; {xp} {t(lang, 'rmXp')}
      </p>

      <section className="panel" aria-labelledby="algos-h">
        <div className="panel-head">
          <h2 id="algos-h">{t(lang, 'rmAlgorithms')}</h2>
          <span className="muted small">
            {t(lang, 'rmTotalProblems')}: {algorithmLog.length}
          </span>
        </div>
        <div className="algo-add">
          <label className="sr-only" htmlFor="algo-cat">
            {t(lang, 'rmCategory')}
          </label>
          <select id="algo-cat" value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <button type="button" className="btn-primary" onClick={() => addAlgorithm(category)}>
            + {t(lang, 'rmAddProblem')}
          </button>
        </div>
        {byCategory.length > 0 && (
          <ul className="algo-list">
            {byCategory.map((c) => (
              <li key={c.name}>
                <span>{c.name}</span>
                <span className="algo-count">{c.count}</span>
              </li>
            ))}
          </ul>
        )}
        {algorithmLog.length > 0 && (
          <button
            type="button"
            className="btn-ghost"
            onClick={() => removeAlgorithm(algorithmLog[algorithmLog.length - 1].id)}
          >
            − {t(lang, 'rmClear')}
          </button>
        )}
      </section>

      <section className="panel" aria-labelledby="proj-h">
        <h2 id="proj-h">{t(lang, 'rmProjectsNav')}</h2>
        <ul className="plain-list">
          {projects.map(({ project, week, month }) => (
            <li key={project.id}>
              <span aria-hidden="true">{projectDone(week.id) ? '✓' : '□'}</span>{' '}
              <Link to={`/roadmap/${month.id}/${week.id}`}>
                {project.title[lang] || project.title.uz}
              </Link>{' '}
              <span className="muted small">
                {t(lang, 'rmMonth')} {month.order}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel" aria-labelledby="refl-h">
        <h2 id="refl-h">{t(lang, 'rmStrongest')} / {t(lang, 'rmWeakest')}</h2>
        <label className="field">
          <span>{t(lang, 'rmStrongest')}</span>
          <textarea
            rows={3}
            value={draft.strongest}
            onChange={(e) => setDraft({ ...draft, strongest: e.target.value })}
          />
        </label>
        <label className="field">
          <span>{t(lang, 'rmWeakest')}</span>
          <textarea
            rows={3}
            value={draft.weakest}
            onChange={(e) => setDraft({ ...draft, weakest: e.target.value })}
          />
        </label>
        <label className="field">
          <span>{t(lang, 'rmNextSpec')}</span>
          <textarea
            rows={3}
            value={draft.next}
            onChange={(e) => setDraft({ ...draft, next: e.target.value })}
          />
        </label>
        <div className="panel-actions">
          <button type="button" className="btn-primary" onClick={() => setReflection(draft)}>
            {t(lang, 'rmSave')}
          </button>
        </div>
      </section>

      <section className="panel report-panel" aria-labelledby="report-h">
        <h2 id="report-h">{t(lang, 'rmReportTitle')}</h2>
        {reportReady ? (
          <dl className="report-list">
            <div>
              <dt>{t(lang, 'rmStudyHours')}</dt>
              <dd>{formatMinutes(totalStudyMinutes)}</dd>
            </div>
            <div>
              <dt>{t(lang, 'rmWeeksDone')}</dt>
              <dd>
                {completedWeeksCount} / {totalWeeks}
              </dd>
            </div>
            <div>
              <dt>{t(lang, 'rmProjectsDone')}</dt>
              <dd>
                {completedProjects} / {projects.length}
              </dd>
            </div>
            <div>
              <dt>{t(lang, 'rmTotalProblems')}</dt>
              <dd>{algorithmLog.length}</dd>
            </div>
            <div>
              <dt>{t(lang, 'rmStrongest')}</dt>
              <dd>{reflection.strongest || '—'}</dd>
            </div>
            <div>
              <dt>{t(lang, 'rmWeakest')}</dt>
              <dd>{reflection.weakest || '—'}</dd>
            </div>
            <div>
              <dt>{t(lang, 'rmNextSpec')}</dt>
              <dd>{reflection.next || '—'}</dd>
            </div>
          </dl>
        ) : (
          <p className="muted">{t(lang, 'rmReportLocked')}</p>
        )}
      </section>
    </div>
  )
}
