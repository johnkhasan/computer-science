import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { useRoadmap } from '../../context/RoadmapContext'
import { getRoadmapProjects, getWeekNumber } from '../../data/roadmap'
import { generateWeekTasks } from '../../data/roadmap/tasks'
import { t } from '../../data/ui'
import type { StatusMap } from '../../utils/roadmapProgress'
import type { RoadmapWeek } from '../../types'

/** Project status is derived from its originating week: the project-type tasks
 * drive the percentage, so there is no separate project state to persist. */
function projectProgress(week: RoadmapWeek, statuses: StatusMap): number {
  const tasks = generateWeekTasks(week).filter((x) => x.type === 'project')
  if (!tasks.length) return 0
  const done = tasks.filter((x) => statuses[x.id] === 'completed').length
  return Math.round((done / tasks.length) * 100)
}

export default function ProjectsPage() {
  const { lang } = useApp()
  const { statuses, weekProgress } = useRoadmap()
  const projects = getRoadmapProjects()

  return (
    <div>
      <header className="hero">
        <span className="section-tag">{t(lang, 'rmSection')}</span>
        <h1>{t(lang, 'rmProjectsNav')}</h1>
        <p className="muted">{projects.length}</p>
      </header>

      <div className="month-grid">
        {projects.map(({ project, week, month }) => {
          const pct = projectProgress(week, statuses)
          return (
            <article className="project-card" key={project.id}>
              <span className="month-num">
                {t(lang, 'rmMonth')} {month.order} &middot; {t(lang, 'rmWeek')} {getWeekNumber(week.id)}
              </span>
              <h3>
                <Link to={`/roadmap/${month.id}/${week.id}`}>
                  {project.title[lang] || project.title.uz}
                </Link>
              </h3>
              <div className="mini-bar">
                <span style={{ width: `${pct}%` }}></span>
              </div>
              <p className="muted small">
                {pct}% &middot; {t(lang, 'rmWeek')} {getWeekNumber(week.id)}: {weekProgress(week)}%
              </p>
              {project.technologies.length > 0 && (
                <p className="chips">
                  {project.technologies.map((tech) => (
                    <span className="chip" key={tech}>
                      {tech}
                    </span>
                  ))}
                </p>
              )}
              <h4 className="sub-head">{t(lang, 'rmRequirements')}</h4>
              <ul className="req-list check">
                {project.requirements.map((r, i) => (
                  <li key={i}>
                    <span aria-hidden="true">{pct === 100 ? '✓' : '□'}</span>{' '}
                    {r.label[lang] || r.label.uz}
                  </li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>
    </div>
  )
}
