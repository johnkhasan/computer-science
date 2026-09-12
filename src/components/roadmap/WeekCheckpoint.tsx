import { useState } from 'react'
import { t } from '../../data/ui'
import { weeklyCheckpointAverage } from '../../utils/roadmapProgress'
import type { Lang, WeeklyCheckpoint } from '../../types'

const SCALE = [1, 2, 3, 4, 5]

export type WeeklyScores = Omit<WeeklyCheckpoint, 'completedAt'>

/**
 * Weekly self-assessment (spec §9). Mounted with `key={weekId}` so the sliders
 * initialise from the saved checkpoint per week without a syncing effect.
 */
export default function WeekCheckpointForm({
  lang,
  saved,
  onSave,
  onClear,
}: {
  lang: Lang
  saved?: WeeklyCheckpoint
  onSave: (scores: WeeklyScores) => void
  onClear: () => void
}) {
  const [cp, setCp] = useState<WeeklyScores>({
    understanding: saved?.understanding ?? 3,
    practice: saved?.practice ?? 3,
    confidence: saved?.confidence ?? 3,
  })

  const avg = weeklyCheckpointAverage({ ...cp, completedAt: '' })
  const fields = [
    { key: 'understanding' as const, label: t(lang, 'rmUnderstanding') },
    { key: 'practice' as const, label: t(lang, 'rmPracticeScore') },
    { key: 'confidence' as const, label: t(lang, 'rmConfidence') },
  ]

  return (
    <section className="panel checkpoint-panel" aria-labelledby="week-cp-h">
      <h2 id="week-cp-h">{t(lang, 'rmWeeklyCheckpoint')}</h2>
      <div className="score-fields">
        {fields.map((f) => (
          <div className="score-field" key={f.key}>
            <span id={`cp-${f.key}`}>{f.label}</span>
            <div className="scale-group" role="group" aria-labelledby={`cp-${f.key}`}>
              {SCALE.map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`scale-btn${cp[f.key] === n ? ' active' : ''}`}
                  aria-pressed={cp[f.key] === n}
                  onClick={() => setCp((prev) => ({ ...prev, [f.key]: n }))}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className={avg < 3 ? 'grade grade-repeat' : 'grade grade-good'}>
        {avg.toFixed(1)} / 5 — {avg < 3 ? t(lang, 'rmRepeatWeek') : t(lang, 'rmContinueNext')}
      </p>
      <div className="panel-actions">
        <button type="button" className="btn-primary" onClick={() => onSave(cp)}>
          {t(lang, 'rmSave')}
        </button>
        {saved && (
          <button type="button" className="btn-ghost" onClick={onClear}>
            {t(lang, 'rmClear')}
          </button>
        )}
        {saved && (
          <span className="muted small">
            {t(lang, 'rmSavedAt')}: {new Date(saved.completedAt).toLocaleDateString()}
          </span>
        )}
      </div>
    </section>
  )
}
