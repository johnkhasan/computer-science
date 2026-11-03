import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { t, TRACK_LABEL } from '../data/ui'
import { getCachedModuleById, lessonPath, loadModuleById, modulePath, trackHomePath, type Track } from '../data/modules'
import Blocks from '../components/blocks/Blocks'
import KeyTerms from '../components/KeyTerms'
import Exercises from '../components/Exercises'
import Quiz from '../components/Quiz'
import NotFoundPage from './NotFoundPage'
import type { Module } from '../types'

export default function LessonPage({ track = 'cs' }: { track?: Track }) {
  const { moduleId, lessonId } = useParams<{ moduleId: string; lessonId: string }>()
  const { lang, getModule, isDone, setDone, setLast } = useApp()
  const navigate = useNavigate()

  const [loadedModule, setLoadedModule] = useState<Module | undefined>(() =>
    moduleId ? getCachedModuleById(moduleId, track) : undefined,
  )
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    if (!moduleId) return
    const cached = getCachedModuleById(moduleId, track)
    if (cached) {
      setLoadedModule(cached)
      return
    }
    let cancelled = false
    setLoadedModule(undefined)
    setNotFound(false)
    loadModuleById(moduleId, track).then((m) => {
      if (cancelled) return
      if (!m) setNotFound(true)
      else setLoadedModule(m)
    })
    return () => {
      cancelled = true
    }
  }, [moduleId, track])

  useEffect(() => {
    // "Continue where you left off" on the home page belongs to the CS course.
    if (track === 'cs' && moduleId && lessonId && loadedModule) setLast(moduleId, lessonId)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleId, lessonId, loadedModule])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [lessonId])

  if (notFound || (moduleId && !getModule(moduleId, track))) return <NotFoundPage />

  if (!loadedModule) {
    return (
      <div style={{ padding: '40px 0', color: 'var(--text-dim)' }}>{t(lang, 'loading')}</div>
    )
  }

  const m = loadedModule
  const l = m.lessons.find((x) => x.id === lessonId)
  if (!l) return <NotFoundPage />

  const idx = m.lessons.findIndex((x) => x.id === lessonId)
  const prevLesson = idx > 0 ? m.lessons[idx - 1] : null
  const nextLesson = idx < m.lessons.length - 1 ? m.lessons[idx + 1] : null
  const done = isDone(l.id)

  return (
    <div>
      <div className="breadcrumb">
        <Link to={trackHomePath(track)}>{t(lang, TRACK_LABEL[track])}</Link> /{' '}
        <Link to={modulePath(track, m.id)}>{m.title[lang] || m.title.uz}</Link> /{' '}
        {l.title[lang] || l.title.uz}
      </div>
      <div className="lesson-header">
        <h1>{l.title[lang] || l.title.uz}</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div style={{ color: 'var(--text-dim)', fontSize: '.8rem' }}>
            {idx + 1} {t(lang, 'lessonOf')} {m.lessons.length}
          </div>
          {(track === 'math' || track === 'ds') && (
            <Link to={trackHomePath(track)} className="lesson-hub-pill">
              💡 {lang === 'uz' ? 'Oddiy Tilda Spravka & Kartochkalar' : 'Mental Models & Flashcards'}
            </Link>
          )}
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
            <button className="undo" onClick={() => setDone(l.id, false)}>
              {t(lang, 'undo')}
            </button>
          </>
        ) : (
          <button onClick={() => setDone(l.id, true)}>{t(lang, 'markComplete')}</button>
        )}
      </div>

      <Quiz lesson={l} />

      <div className="lesson-nav">
        {prevLesson ? (
          <button onClick={() => navigate(lessonPath(track, m.id, prevLesson.id))}>
            <span className="dir">&larr; {t(lang, 'prev')}</span>
            {prevLesson.title[lang] || prevLesson.title.uz}
          </button>
        ) : (
          <button disabled>
            <span className="dir">&larr; {t(lang, 'prev')}</span>&mdash;
          </button>
        )}
        {nextLesson ? (
          <button style={{ textAlign: 'right' }} onClick={() => navigate(lessonPath(track, m.id, nextLesson.id))}>
            <span className="dir">{t(lang, 'next')} &rarr;</span>
            {nextLesson.title[lang] || nextLesson.title.uz}
          </button>
        ) : (
          <button style={{ textAlign: 'right' }} onClick={() => navigate(modulePath(track, m.id))}>
            <span className="dir">{t(lang, 'backToModule')}</span>&mdash;
          </button>
        )}
      </div>
    </div>
  )
}
