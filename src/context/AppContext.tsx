import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { getModulesIndex, type Track } from '../data/modules'
import type { Lang, LastVisited, LessonRef, ModuleIndexEntry, Theme } from '../types'

const STORAGE_LANG = 'cs_lang'
const STORAGE_PROGRESS = 'cs_progress'
const STORAGE_LAST = 'cs_last'
const STORAGE_THEME = 'cs_theme'
const STORAGE_SIDEBAR = 'cs_sidebar_collapsed'

function readLang(): Lang {
  try {
    return localStorage.getItem(STORAGE_LANG) === 'en' ? 'en' : 'uz'
  } catch {
    return 'uz'
  }
}

function readTheme(): Theme {
  try {
    const v = localStorage.getItem(STORAGE_THEME)
    return v === 'light' || v === 'dark' ? v : 'system'
  } catch {
    return 'system'
  }
}

function readSidebarCollapsed(): boolean {
  try {
    return localStorage.getItem(STORAGE_SIDEBAR) === '1'
  } catch {
    return false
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

function percentDone(list: ModuleIndexEntry[], progress: Record<string, true>): number {
  let total = 0
  let done = 0
  list.forEach((m) => {
    m.lessons.forEach((l) => {
      total++
      if (progress[l.id]) done++
    })
  })
  return total ? Math.round((done / total) * 100) : 0
}

interface AppContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  theme: Theme
  setTheme: (theme: Theme) => void
  sidebarCollapsed: boolean
  toggleSidebarCollapsed: () => void
  modules: ModuleIndexEntry[]
  /** Statistical Theory & Mathematics section — a separate track of modules. */
  mathModules: ModuleIndexEntry[]
  /** Coding for Data Science & Data Management — the third lesson track. */
  dsModules: ModuleIndexEntry[]
  getModule: (id: string, track?: Track) => ModuleIndexEntry | undefined
  getLessonRef: (moduleId: string, lessonId: string) => { module: ModuleIndexEntry; lesson: LessonRef } | null
  progress: Record<string, true>
  isDone: (lessonId: string) => boolean
  setDone: (lessonId: string, value: boolean) => void
  last: LastVisited | null
  setLast: (moduleId: string, lessonId: string) => void
  moduleProgress: (m: ModuleIndexEntry) => number
  overallProgress: number
  mathOverallProgress: number
  dsOverallProgress: number
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readLang)
  const [theme, setThemeState] = useState<Theme>(readTheme)
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(readSidebarCollapsed)
  const [progress, setProgressState] = useState<Record<string, true>>(readProgress)
  const [last, setLastState] = useState<LastVisited | null>(readLast)

  const modules = useMemo(() => getModulesIndex('cs'), [])
  const mathModules = useMemo(() => getModulesIndex('math'), [])
  const dsModules = useMemo(() => getModulesIndex('ds'), [])

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem(STORAGE_LANG, l)
    } catch {
      /* ignore quota / privacy-mode errors */
    }
  }, [])

  const setTheme = useCallback((th: Theme) => {
    setThemeState(th)
    try {
      localStorage.setItem(STORAGE_THEME, th)
    } catch {
      /* ignore */
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'light' || theme === 'dark') root.setAttribute('data-theme', theme)
    else root.removeAttribute('data-theme')
  }, [theme])

  const toggleSidebarCollapsed = useCallback(() => {
    setSidebarCollapsed((prev) => {
      const next = !prev
      try {
        localStorage.setItem(STORAGE_SIDEBAR, next ? '1' : '0')
      } catch {
        /* ignore */
      }
      return next
    })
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

  const getModule = useCallback(
    (id: string, track: Track = 'cs') =>
      (track === 'math' ? mathModules : track === 'ds' ? dsModules : modules).find((m) => m.id === id),
    [modules, mathModules, dsModules],
  )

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

  const overallProgress = useMemo(() => percentDone(modules, progress), [modules, progress])
  const mathOverallProgress = useMemo(() => percentDone(mathModules, progress), [mathModules, progress])
  const dsOverallProgress = useMemo(() => percentDone(dsModules, progress), [dsModules, progress])

  const value = useMemo<AppContextValue>(
    () => ({
      lang,
      setLang,
      theme,
      setTheme,
      sidebarCollapsed,
      toggleSidebarCollapsed,
      modules,
      mathModules,
      dsModules,
      getModule,
      getLessonRef,
      progress,
      isDone,
      setDone,
      last,
      setLast,
      moduleProgress,
      overallProgress,
      mathOverallProgress,
      dsOverallProgress,
    }),
    [
      lang,
      setLang,
      theme,
      setTheme,
      sidebarCollapsed,
      toggleSidebarCollapsed,
      modules,
      mathModules,
      dsModules,
      getModule,
      getLessonRef,
      progress,
      isDone,
      setDone,
      last,
      setLast,
      moduleProgress,
      overallProgress,
      mathOverallProgress,
      dsOverallProgress,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
