import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { t } from '../data/ui.js'
import Blocks from '../components/blocks/Blocks.jsx'
import KeyTerms from '../components/KeyTerms.jsx'
import Exercises from '../components/Exercises.jsx'
import Quiz from '../components/Quiz.jsx'
import NotFoundPage from './NotFoundPage.jsx'

export default function LessonPage() {
  const { moduleId, lessonId } = useParams()
  const { lang, getLesson, isDone, setDone, setLast } = useApp()
  const navigate = useNavigate()
  const found = getLesson(moduleId, lessonId)

  useEffect(() => {
    if (found) setLast(moduleId, lessonId)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleId, lessonId])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [lessonId])

  if (!found) return <NotFoundPage />

  const { module: m, lesson: l } = found
  const ids = (m.lessons || []).map((x) => x.id)
  const idx = ids.indexOf(lessonId)
  const prevLesson = idx > 0 ? m.lessons[idx - 1] : null
  const nextLesson = idx < m.lessons.length - 1 ? m.lessons[idx + 1] : null
  const done = isDone(lessonId)

  return (
    <div>
      <div className="breadcrumb">
        <Link to="/">{t(lang, 'home')}</Link> / <Link to={`/module/${m.id}`}>{m.title[lang] || m.title.uz}</Link> /{' '}
        {l.title[lang] || l.title.uz}
      </div>
      <div className="lesson-header">
        <h1>{l.title[lang] || l.title.uz}</h1>
        <div style={{ color: 'var(--text-dim)', fontSize: '.8rem' }}>
          {idx + 1} {t(lang, 'lessonOf')} {m.lessons.length}
        </div>
      </div>
      {l.summary && <p className="lesson-summary">{l.summary[lang] || l.summary.uz}</p>}

      <div className="lesson-body">
        <Blocks blocks={l.blocks} lang={lang} />
      </div>

      <KeyTerms terms={l.keyTerms} />
      <Exercises exercises={l.exercises} />

      <div className="mark-complete">
        {done ? (
          <>
            <span className="ok">&#10003; {t(lang, 'completed')}</span>
            <button className="undo" onClick={() => setDone(lessonId, false)}>
              {t(lang, 'undo')}
            </button>
          </>
        ) : (
          <button onClick={() => setDone(lessonId, true)}>{t(lang, 'markComplete')}</button>
        )}
      </div>

      <Quiz lesson={l} />

      <div className="lesson-nav">
        {prevLesson ? (
          <button onClick={() => navigate(`/lesson/${m.id}/${prevLesson.id}`)}>
            <span className="dir">&larr; {t(lang, 'prev')}</span>
            {prevLesson.title[lang] || prevLesson.title.uz}
          </button>
        ) : (
          <button disabled>
            <span className="dir">&larr; {t(lang, 'prev')}</span>&mdash;
          </button>
        )}
        {nextLesson ? (
          <button style={{ textAlign: 'right' }} onClick={() => navigate(`/lesson/${m.id}/${nextLesson.id}`)}>
            <span className="dir">{t(lang, 'next')} &rarr;</span>
            {nextLesson.title[lang] || nextLesson.title.uz}
          </button>
        ) : (
          <button style={{ textAlign: 'right' }} onClick={() => navigate(`/module/${m.id}`)}>
            <span className="dir">{t(lang, 'backToModule')}</span>&mdash;
          </button>
        )}
      </div>
    </div>
  )
}
