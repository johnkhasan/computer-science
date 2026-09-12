import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { getModulesIndex } from '../data/modules'
import type { Lang, LastVisited, LessonRef, ModuleIndexEntry } from '../types'

const STORAGE_LANG = 'cs_lang'
const STORAGE_PROGRESS = 'cs_progress'
const STORAGE_LAST = 'cs_last'

function readLang(): Lang {
  try {
    return localStorage.getItem(STORAGE_LANG) === 'en' ? 'en' : 'uz'
  } catch {
    return 'uz'
  }
}

function readProgress(): Record<string, true> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_PROGRESS) || '{}')
  } catch {
    return {}
  }
}

function readLast(): LastVisited | null {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_LAST) || 'null')
  } catch {
    return null
  }
}

interface AppContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  modules: ModuleIndexEntry[]
  getModule: (id: string) => ModuleIndexEntry | undefined
  getLessonRef: (moduleId: string, lessonId: string) => { module: ModuleIndexEntry; lesson: LessonRef } | null
  progress: Record<string, true>
  isDone: (lessonId: string) => boolean
  setDone: (lessonId: string, value: boolean) => void
  last: LastVisited | null
  setLast: (moduleId: string, lessonId: string) => void
  moduleProgress: (m: ModuleIndexEntry) => number
  overallProgress: number
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readLang)
  const [progress, setProgressState] = useState<Record<string, true>>(readProgress)
  const [last, setLastState] = useState<LastVisited | null>(readLast)

  const modules = useMemo(() => getModulesIndex(), [])

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem(STORAGE_LANG, l)
    } catch {
      /* ignore quota / privacy-mode errors */
    }
  }, [])

  const setDone = useCallback((lessonId: string, value: boolean) => {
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

  const isDone = useCallback((lessonId: string) => !!progress[lessonId], [progress])

  const setLast = useCallback((moduleId: string, lessonId: string) => {
    const value = { m: moduleId, l: lessonId }
    setLastState(value)
    try {
      localStorage.setItem(STORAGE_LAST, JSON.stringify(value))
    } catch {
      /* ignore */
    }
  }, [])

  const getModule = useCallback((id: string) => modules.find((m) => m.id === id), [modules])

  const getLessonRef = useCallback(
    (moduleId: string, lessonId: string) => {
      const m = getModule(moduleId)
      if (!m) return null
      const lesson = m.lessons.find((l) => l.id === lessonId)
      return lesson ? { module: m, lesson } : null
    },
    [getModule],
  )

  const moduleProgress = useCallback(
    (m: ModuleIndexEntry) => {
      const ids = m.lessons.map((l) => l.id)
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
      m.lessons.forEach((l) => {
        total++
        if (progress[l.id]) done++
      })
    })
    return total ? Math.round((done / total) * 100) : 0
  }, [modules, progress])

  const value = useMemo<AppContextValue>(
    () => ({
      lang,
      setLang,
      modules,
      getModule,
      getLessonRef,
      progress,
      isDone,
      setDone,
      last,
      setLast,
      moduleProgress,
      overallProgress,
    }),
    [lang, setLang, modules, getModule, getLessonRef, progress, isDone, setDone, last, setLast, moduleProgress, overallProgress],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
