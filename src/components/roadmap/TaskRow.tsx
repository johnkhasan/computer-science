import { t } from '../../data/ui'
import { taskTypeLabel } from '../../data/roadmap/tasks'
import type { Lang, RoadmapTask, TaskStatus } from '../../types'

const STATUSES: TaskStatus[] = ['todo', 'in-progress', 'completed', 'skipped']

const STATUS_KEY = {
  todo: 'rmTodo',
  'in-progress': 'rmInProgress',
  completed: 'rmCompletedStatus',
  skipped: 'rmSkipped',
} as const

const STATUS_GLYPH: Record<TaskStatus, string> = {
  todo: '○',
  'in-progress': '◐',
  completed: '✓',
  skipped: '–',
}

export default function TaskRow({
  task,
  status,
  lang,
  onChange,
}: {
  task: RoadmapTask
  status: TaskStatus
  lang: Lang
  onChange: (status: TaskStatus) => void
}) {
  const typeLabel = taskTypeLabel(task.type)
  return (
    <li className={`task-row status-${status}`}>
      <div className="task-main">
        <span className={`task-type type-${task.type}`}>{typeLabel[lang] || typeLabel.uz}</span>
        <span className="task-title">
          {task.title[lang] || task.title.uz}
          {task.detail && (
            <span className="task-detail">{task.detail[lang] || task.detail.uz}</span>
          )}
        </span>
        <span className="task-time">{task.estimatedMinutes} min</span>
      </div>
      <div className="task-actions">
        {task.url && (
          <a
            className="task-link"
            href={task.url}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={t(lang, 'rmOpenResource')}
            title={t(lang, 'rmOpenResource')}
          >
            ↗
          </a>
        )}
        <div className="status-group" role="group" aria-label={t(lang, 'rmTaskStatusLabel')}>
          {STATUSES.map((s) => (
            <button
              key={s}
              type="button"
              className={`status-btn s-${s}${status === s ? ' active' : ''}`}
              aria-pressed={status === s}
              title={t(lang, STATUS_KEY[s])}
              onClick={() => onChange(s)}
            >
              <span aria-hidden="true">{STATUS_GLYPH[s]}</span>
              <span className="status-btn-label">{t(lang, STATUS_KEY[s])}</span>
            </button>
          ))}
        </div>
      </div>
    </li>
  )
}
