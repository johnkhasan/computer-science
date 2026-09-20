import { Link, useParams } from 'react-router-dom'
import TaskRow from '../../components/roadmap/TaskRow'
import WeekCheckpointForm from '../../components/roadmap/WeekCheckpoint'
import WeekNotes from '../../components/roadmap/WeekNotes'
import { useApp } from '../../context/AppContext'
import { useRoadmap } from '../../context/RoadmapContext'
import { getRoadmapMonth, getRoadmapWeek, getWeekNumber } from '../../data/roadmap'
import { dayName, generateWeekTasks, groupTasksByDay, weekEstimatedMinutes } from '../../data/roadmap/tasks'
import { t } from '../../data/ui'
import { formatMinutes } from '../../utils/roadmapProgress'

export default function RoadmapWeekPage() {
  const { monthId = '', weekId = '' } = useParams()
  const { lang } = useApp()
  const {
    taskStatus,
    setTaskStatus,
    weekProgress,
    notes,
    setNote,
    weeklyCheckpoints,
    setWeeklyCheckpoint,
    clearWeeklyCheckpoint,
  } = useRoadmap()

  const month = getRoadmapMonth(monthId)
  const week = getRoadmapWeek(monthId, weekId)
  const savedCp = week ? weeklyCheckpoints[week.id] : undefined

  if (!week || !month) {
    return (
      <div>
        <p>{t(lang, 'rmNotFound')}</p>
        <Link to="/roadmap">{t(lang, 'rmBackToRoadmap')}</Link>
      </div>
    )
  }

  const tasks = generateWeekTasks(week)
  const days = groupTasksByDay(tasks)
  const pct = weekProgress(week)

  return (
    <div>
      <nav className="breadcrumb">
        <Link to="/roadmap">{t(lang, 'rmSection')}</Link> &rsaquo;{' '}
        <Link to={`/roadmap/${month.id}`}>
          {t(lang, 'rmMonth')} {month.order}
        </Link>{' '}
        &rsaquo; {t(lang, 'rmWeek')} {getWeekNumber(week.id)}
      </nav>

      <header className="lesson-header">
        <span className="section-tag">
          {t(lang, 'rmWeek')} {getWeekNumber(week.id)}
        </span>
        <h1>{week.title[lang] || week.title.uz}</h1>
        <div className="mini-bar hero-bar">
          <span style={{ width: `${pct}%` }}></span>
        </div>
        <p className="muted small">
          {pct}% &middot; {tasks.length} {t(lang, 'rmTasksWord')} &middot; {t(lang, 'rmEstimated')}:{' '}
          {formatMinutes(weekEstimatedMinutes(week))}
        </p>
      </header>

      {week.goal && (
        <section className="panel week-goal">
          <h2>{t(lang, 'rmWeekGoal')}</h2>
          <p>{week.goal[lang] || week.goal.uz}</p>
        </section>
      )}

      <section className="panel">
        <h2>{t(lang, 'rmTopics')}</h2>
        <ul className="req-list">
          {week.topics.map((topic, i) => (
            <li key={i}>{topic[lang] || topic.uz}</li>
          ))}
        </ul>
      </section>

      {days.map(({ day, tasks: dayTasks }) => (
        <section className="panel day-panel" key={day} aria-labelledby={`day-${day}`}>
          <div className="panel-head">
            <h2 id={`day-${day}`}>
              {t(lang, 'rmDay')} {day} &middot; {dayName(day)[lang] || dayName(day).uz}
            </h2>
            <span className="muted small">
              {formatMinutes(dayTasks.reduce((s, x) => s + x.estimatedMinutes, 0))}
            </span>
          </div>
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
        </section>
      ))}

      {week.resources.length > 0 && (
        <section className="panel">
          <h2>{t(lang, 'rmResourcesLabel')}</h2>
          <ul className="resource-list">
            {week.resources.map((r) => (
              <li key={r.url + r.title}>
                <a className="resource-row" href={r.url} target="_blank" rel="noreferrer noopener">
                  <span className="resource-title">{r.title}</span>
                  <span className="tag type">{r.type}</span>
                  <span className={`tag ${r.free ? 'free' : 'paid'}`}>
                    {r.free ? t(lang, 'rmFree') : t(lang, 'rmPaid')}
                  </span>
                </a>
                {r.description && (
                  <p className="muted small">{r.description[lang] || r.description.uz}</p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {week.practice && week.practice.length > 0 && (
        <section className="panel">
          <h2>{t(lang, 'rmPracticeLabel')}</h2>
          <ul className="req-list">
            {week.practice.map((p, i) => (
              <li key={i}>{p[lang] || p.uz}</li>
            ))}
          </ul>
        </section>
      )}

      {week.project && (
        <section className="panel">
          <h2>{t(lang, 'rmProjectLabel')}</h2>
          <h3>{week.project.title[lang] || week.project.title.uz}</h3>
          {week.project.technologies.length > 0 && (
            <p className="chips">
              {week.project.technologies.map((tech) => (
                <span className="chip" key={tech}>
                  {tech}
                </span>
              ))}
            </p>
          )}
          <h4 className="sub-head">{t(lang, 'rmRequirements')}</h4>
          <ul className="req-list">
            {week.project.requirements.map((r, i) => (
              <li key={i}>{r.label[lang] || r.label.uz}</li>
            ))}
          </ul>
        </section>
      )}

      {week.done && (
        <section className="panel week-done">
          <h2>{t(lang, 'rmDone')}</h2>
          <p>{week.done[lang] || week.done.uz}</p>
        </section>
      )}

      <WeekNotes
        key={`notes-${week.id}`}
        lang={lang}
        initial={notes[week.id] ?? ''}
        onSave={(text) => setNote(week.id, text)}
      />

      <WeekCheckpointForm
        key={`cp-${week.id}`}
        lang={lang}
        saved={savedCp}
        onSave={(scores) => setWeeklyCheckpoint(week.id, scores)}
        onClear={() => clearWeeklyCheckpoint(week.id)}
      />

    </div>
  )
}
