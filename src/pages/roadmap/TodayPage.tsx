import { useState } from 'react'
import { Link } from 'react-router-dom'
import StudyTimer from '../../components/roadmap/StudyTimer'
import TaskRow from '../../components/roadmap/TaskRow'
import { useApp } from '../../context/AppContext'
import { useRoadmap } from '../../context/RoadmapContext'
import { getWeekNumber } from '../../data/roadmap'
import { dayName, generateWeekTasks, groupTasksByDay } from '../../data/roadmap/tasks'
import { t } from '../../data/ui'
import { formatMinutes } from '../../utils/roadmapProgress'

export default function TodayPage() {
  const { lang } = useApp()
  const { currentWeek, currentMonth, statuses, taskStatus, setTaskStatus, addSession, streak } =
    useRoadmap()
  const [timerOpen, setTimerOpen] = useState(false)

  const today = new Date().toLocaleDateString(lang === 'en' ? 'en-GB' : 'uz-UZ', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  if (!currentWeek || !currentMonth) {
    return (
      <div>
        <header className="hero">
          <span className="section-tag">{today}</span>
          <h1>{t(lang, 'rmToday')}</h1>
          <p>{t(lang, 'rmNoCurrentWeek')}</p>
        </header>
        <Link className="btn-primary" to="/progress">
          {t(lang, 'rmProgressNav')}
        </Link>
      </div>
    )
  }

  // Self-paced: "today" is the first day of the current week that still has
  // unresolved tasks, not a calendar weekday.
  const days = groupTasksByDay(generateWeekTasks(currentWeek))
  const activeDay =
    days.find((d) => d.tasks.some((x) => {
      const s = statuses[x.id]
      return s !== 'completed' && s !== 'skipped'
    })) ?? days[days.length - 1]

  const dayTasks = activeDay.tasks
  const remaining = dayTasks.filter((x) => {
    const s = statuses[x.id]
    return s !== 'completed' && s !== 'skipped'
  })
  const estimated = remaining.reduce((s, x) => s + x.estimatedMinutes, 0)

  return (
    <div>
      <header className="hero today-hero">
        <span className="section-tag">{today}</span>
        <h1>{t(lang, 'rmToday')}</h1>
        <p className="today-locator">
          <Link to={`/roadmap/${currentMonth.id}`}>
            {t(lang, 'rmMonth')} {currentMonth.order}
          </Link>{' '}
          &middot;{' '}
          <Link to={`/roadmap/${currentMonth.id}/${currentWeek.id}`}>
            {t(lang, 'rmWeek')} {getWeekNumber(currentWeek.id)}
          </Link>{' '}
          &middot; {t(lang, 'rmDay')} {activeDay.day} ({dayName(activeDay.day)[lang] || dayName(activeDay.day).uz})
        </p>
        <h2 className="today-topic">{currentWeek.title[lang] || currentWeek.title.uz}</h2>
        <p className="muted">
          <strong>{t(lang, 'rmGoal')}:</strong> {currentMonth.goal[lang] || currentMonth.goal.uz}
        </p>
      </header>

      <section className="panel" aria-labelledby="today-tasks-h">
        <div className="panel-head">
          <h2 id="today-tasks-h">{t(lang, 'rmTodayTask')}</h2>
          <span className="muted small">
            {t(lang, 'rmEstimated')}: {formatMinutes(estimated)}
          </span>
        </div>
        {dayTasks.length ? (
          <ul className="task-list">
            {dayTasks.map((task) => (
              <TaskRow
                key={task.id}
                task={task}
                lang={lang}
                status={taskStatus(task.id)}
                onChange={(s) => setTaskStatus(task.id, s)}
              />
            ))}
          </ul>
        ) : (
          <p className="muted">{t(lang, 'rmAllDone')}</p>
        )}
        {dayTasks.length > 0 && !remaining.length && (
          <p className="muted">{t(lang, 'rmAllDone')}</p>
        )}
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2>{t(lang, 'rmStartSession')}</h2>
          <span className="muted small">
            {t(lang, 'rmStreak')}: {streak} {t(lang, 'rmDaysShort')}
          </span>
        </div>
        {timerOpen ? (
          <StudyTimer
            lang={lang}
            onLogSession={(minutes, startedAt) =>
              addSession(minutes, remaining[0]?.id, startedAt)
            }
          />
        ) : (
          <button type="button" className="btn-primary" onClick={() => setTimerOpen(true)}>
            {t(lang, 'rmStartSession')}
          </button>
        )}
      </section>

      <div className="panel-actions">
        <Link className="btn-ghost" to={`/roadmap/${currentMonth.id}/${currentWeek.id}`}>
          {t(lang, 'rmOpenWeek')}
        </Link>
        <Link className="btn-ghost" to="/roadmap">
          {t(lang, 'rmBackToRoadmap')}
        </Link>
      </div>
    </div>
  )
}
