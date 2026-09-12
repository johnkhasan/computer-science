import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { getModules } from '../data/modules.js'

const STORAGE_LANG = 'cs_lang'
const STORAGE_PROGRESS = 'cs_progress'
const STORAGE_LAST = 'cs_last'

function readLang() {
  try {
    return localStorage.getItem(STORAGE_LANG) === 'en' ? 'en' : 'uz'
  } catch {
    return 'uz'
  }
}

function readProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_PROGRESS) || '{}')
  } catch {
    return {}
  }
}

function readLast() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_LAST) || 'null')
  } catch {
    return null
  }
}

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [lang, setLangState] = useState(readLang)
  const [progress, setProgressState] = useState(readProgress)
  const [last, setLastState] = useState(readLast)

  const modules = useMemo(() => getModules(), [])

  const setLang = useCallback((l) => {
    setLangState(l)
    try {
      localStorage.setItem(STORAGE_LANG, l)
    } catch {
      /* ignore quota / privacy-mode errors */
    }
  }, [])

  const setDone = useCallback((lessonId, value) => {
    setProgressState((prev) => {
      const next = { ...prev }
      if (value) next[lessonId] = true
      else delete next[lessonId]
      try {
        localStorage.setItem(STORAGE_PROGRESS, JSON.stringify(next))
      } catch {
        /* ignore */
      }
      return next
    })
  }, [])

  const isDone = useCallback((lessonId) => !!progress[lessonId], [progress])

  const setLast = useCallback((moduleId, lessonId) => {
    const value = { m: moduleId, l: lessonId }
    setLastState(value)
    try {
      localStorage.setItem(STORAGE_LAST, JSON.stringify(value))
    } catch {
      /* ignore */
    }
  }, [])

  const getModule = useCallback((id) => modules.find((m) => m.id === id), [modules])

  const getLesson = useCallback(
    (moduleId, lessonId) => {
      const m = getModule(moduleId)
      if (!m) return null
      const lesson = (m.lessons || []).find((l) => l.id === lessonId)
      return lesson ? { module: m, lesson } : null
    },
    [getModule],
  )

  const moduleProgress = useCallback(
    (m) => {
      const ids = (m.lessons || []).map((l) => l.id)
      if (!ids.length) return 0
      const done = ids.filter((id) => progress[id]).length
      return Math.round((done / ids.length) * 100)
    },
    [progress],
  )

  const overallProgress = useMemo(() => {
    let total = 0
    let done = 0
    modules.forEach((m) => {
      ;(m.lessons || []).forEach((l) => {
        total++
        if (progress[l.id]) done++
      })
    })
    return total ? Math.round((done / total) * 100) : 0
  }, [modules, progress])

  const value = useMemo(
    () => ({
      lang,
      setLang,
      modules,
      getModule,
      getLesson,
      progress,
      isDone,
      setDone,
      last,
      setLast,
      moduleProgress,
      overallProgress,
    }),
    [lang, setLang, modules, getModule, getLesson, progress, isDone, setDone, last, setLast, moduleProgress, overallProgress],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
