import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { t } from '../data/ui'
import { renderInline } from '../utils/inlineText'
import type { Exercise, Lang } from '../types'

function ExerciseItem({ ex, lang }: { ex: Exercise; lang: Lang }) {
  const [showHint, setShowHint] = useState(false)
  const [showSolution, setShowSolution] = useState(false)
  return (
    <li className="exercise-item">
      <div className="exercise-prompt">{renderInline(ex.prompt[lang] || ex.prompt.uz)}</div>
      <div className="exercise-actions">
        {ex.hint && (
          <button type="button" className="hint-toggle" onClick={() => setShowHint((s) => !s)}>
            {t(lang, showHint ? 'hideHint' : 'showHint')}
          </button>
        )}
        {(ex.solution || ex.solutionCode) && (
          <button type="button" className="hint-toggle" onClick={() => setShowSolution((s) => !s)}>
            {t(lang, showSolution ? 'hideSolution' : 'showSolution')}
          </button>
        )}
      </div>
      {showHint && ex.hint && <div className="exercise-hint">{renderInline(ex.hint[lang] || ex.hint.uz)}</div>}
      {showSolution && (
        <div className="exercise-solution">
          {ex.solution && <div>{renderInline(ex.solution[lang] || ex.solution.uz)}</div>}
          {ex.solutionCode && (
            <pre>
              <code>{ex.solutionCode}</code>
            </pre>
          )}
        </div>
      )}
    </li>
  )
}

export default function Exercises({ exercises }: { exercises?: Exercise[] }) {
  const { lang } = useApp()
  if (!exercises || !exercises.length) return null
  return (
    <div className="exercises">
      <h3>{t(lang, 'exercisesHeading')}</h3>
      <ol className="exercise-list">
        {exercises.map((ex, i) => (
          <ExerciseItem ex={ex} lang={lang} key={i} />
        ))}
      </ol>
    </div>
  )
}
