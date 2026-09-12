import { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { t } from '../data/ui.js'
import { renderInline } from '../utils/inlineText.jsx'

export default function Quiz({ lesson }) {
  const { lang, setDone } = useApp()
  const [selected, setSelected] = useState({})
  const [checked, setChecked] = useState(false)

  if (!lesson.quiz || !lesson.quiz.length) return null

  const select = (qi, oi) => {
    setSelected((prev) => ({ ...prev, [qi]: oi }))
    if (checked) setChecked(false)
  }

  const allCorrect = lesson.quiz.every((q, qi) => selected[qi] === q.correct)

  const check = () => {
    setChecked(true)
    if (allCorrect) setDone(lesson.id, true)
  }

  return (
    <div className="quiz">
      <h3>{t(lang, 'quizHeading')}</h3>
      {lesson.quiz.map((q, qi) => (
        <div className="quiz-q" key={qi}>
          <div className="q-text">
            {qi + 1}. {renderInline(q.q[lang] || q.q.uz)}
          </div>
          {q.options.map((opt, oi) => {
            const isSelected = selected[qi] === oi
            let cls = 'quiz-opt'
            if (isSelected) cls += ' selected'
            if (checked) {
              if (oi === q.correct) cls += ' correct'
              else if (isSelected) cls += ' incorrect'
            }
            return (
              <label className={cls} key={oi} onClick={() => select(qi, oi)}>
                <input type="radio" name={`q-${lesson.id}-${qi}`} checked={isSelected} readOnly />
                <span>{renderInline(opt[lang] || opt.uz)}</span>
              </label>
            )
          })}
          {checked && q.explanation && (
            <div className="quiz-explanation">{renderInline(q.explanation[lang] || q.explanation.uz)}</div>
          )}
        </div>
      ))}
      <div className="quiz-actions">
        <button onClick={check}>{t(lang, 'checkAnswers')}</button>
        {checked && (
          <span className={`quiz-result ${allCorrect ? 'pass' : 'fail'}`}>
            {allCorrect ? t(lang, 'quizPass') : t(lang, 'quizFail')}
          </span>
        )}
      </div>
    </div>
  )
}
