import { useState } from 'react'
import { t } from '../../data/ui'
import { monthlyCheckpointTotal, monthlyGrade } from '../../utils/roadmapProgress'
import type { Lang, MonthlyCheckpoint } from '../../types'

export type MonthlyScores = Omit<MonthlyCheckpoint, 'completedAt'>

const GRADE_KEY = {
  excellent: 'rmGradeExcellent',
  good: 'rmGradeGood',
  review: 'rmGradeReview',
  repeat: 'rmGradeRepeat',
} as const

/**
 * Monthly score card (spec §10): four sections out of 25 each. Mounted with
 * `key={monthId}` so the inputs reset when you move to another month.
 */
export default function MonthCheckpointForm({
  lang,
  saved,
  onSave,
  onClear,
}: {
  lang: Lang
  saved?: MonthlyCheckpoint
  onSave: (scores: MonthlyScores) => void
  onClear: () => void
}) {
  const [scores, setScores] = useState<MonthlyScores>({
    theory: saved?.theory ?? 0,
    practice: saved?.practice ?? 0,
    project: saved?.project ?? 0,
    explanation: saved?.explanation ?? 0,
  })

  const total = monthlyCheckpointTotal({ ...scores, completedAt: '' })
  const grade = monthlyGrade(total)
  const fields = [
    { key: 'theory' as const, label: t(lang, 'rmTheory') },
    { key: 'practice' as const, label: t(lang, 'rmPracticeScore') },
    { key: 'project' as const, label: t(lang, 'rmProjectScore') },
    { key: 'explanation' as const, label: t(lang, 'rmExplanation') },
  ]

  return (
    <section className="panel checkpoint-panel" aria-labelledby="month-cp-h">
      <h2 id="month-cp-h">{t(lang, 'rmMonthlyCheckpoint')}</h2>
      <div className="score-fields">
        {fields.map((f) => (
          <label className="score-field" key={f.key}>
            <span>{f.label} / 25</span>
            <input
              type="number"
              min={0}
              max={25}
              value={scores[f.key]}
              onChange={(e) =>
                setScores((prev) => ({
                  ...prev,
                  [f.key]: Math.max(0, Math.min(25, Number(e.target.value) || 0)),
                }))
              }
            />
          </label>
        ))}
      </div>
      <p className={`grade grade-${grade}`}>
        <strong>{total} / 100</strong> — {t(lang, GRADE_KEY[grade])}
      </p>
      <div className="panel-actions">
        <button type="button" className="btn-primary" onClick={() => onSave(scores)}>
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
