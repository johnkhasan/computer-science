import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { getRoadmapMonths } from '../data/roadmap'
import { generateWeekTasks } from '../data/roadmap/tasks'
import {
  completedProjectsCount,
  completedTasksCount,
  findCurrentMonth,
  findCurrentWeek,
  isMonthComplete,
  isWeekComplete,
  monthProgress as calcMonthProgress,
  overallRoadmapProgress,
  streakDays,
  toDayKey,
  totalStudyMinutes as calcTotalStudyMinutes,
  weekProgress as calcWeekProgress,
  type StatusMap,
} from '../utils/roadmapProgress'
import type {
  AlgorithmEntry,
  MonthlyCheckpoint,
  RoadmapMonth,
  RoadmapTask,
  RoadmapWeek,
  StudySession,
  TaskStatus,
  WeeklyCheckpoint,
} from '../types'

/* Roadmap state is persisted under its own `cs_roadmap_*` namespace so it can
 * never collide with the module-course keys owned by AppContext. */
const K_STATUS = 'cs_roadmap_status'
const K_DATES = 'cs_roadmap_task_dates'
const K_SESSIONS = 'cs_roadmap_sessions'
const K_NOTES = 'cs_roadmap_notes'
const K_WEEK_CP = 'cs_roadmap_week_checkpoints'
const K_MONTH_CP = 'cs_roadmap_month_checkpoints'
const K_ALGOS = 'cs_roadmap_algorithms'
const K_REFLECTION = 'cs_roadmap_reflection'

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return (parsed ?? fallback) as T
  } catch {
    return fallback
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* ignore quota / privacy-mode errors */
  }
}

export interface Reflection {
  strongest: string
  weakest: string
  next: string
}

const EMPTY_REFLECTION: Reflection = { strongest: '', weakest: '', next: '' }

interface RoadmapContextValue {
  months: RoadmapMonth[]
  statuses: StatusMap
  taskStatus: (taskId: string) => TaskStatus
  setTaskStatus: (taskId: string, status: TaskStatus) => void
  sessions: StudySession[]
  addSession: (durationMinutes: number, taskId?: string, startedAt?: string) => void
  notes: Record<string, string>
  setNote: (weekId: string, text: string) => void
  weeklyCheckpoints: Record<string, WeeklyCheckpoint>
  setWeeklyCheckpoint: (weekId: string, cp: Omit<WeeklyCheckpoint, 'completedAt'>) => void
  clearWeeklyCheckpoint: (weekId: string) => void
  monthlyCheckpoints: Record<string, MonthlyCheckpoint>
  setMonthlyCheckpoint: (monthId: string, cp: Omit<MonthlyCheckpoint, 'completedAt'>) => void
  clearMonthlyCheckpoint: (monthId: string) => void
  algorithmLog: AlgorithmEntry[]
  addAlgorithm: (category: string) => void
  removeAlgorithm: (id: string) => void
  reflection: Reflection
  setReflection: (value: Reflection) => void
  // derived
  weekProgress: (week: RoadmapWeek) => number
  monthProgress: (month: RoadmapMonth) => number
  overallProgress: number
  currentWeek: RoadmapWeek | null
  currentMonth: RoadmapMonth | null
  todayTasks: RoadmapTask[]
  totalStudyMinutes: number
  completedTasks: number
  completedProjects: number
  streak: number
  weekComplete: (week: RoadmapWeek) => boolean
  monthComplete: (month: RoadmapMonth) => boolean
  completedWeeksCount: number
  completedMonthsCount: number
}

const RoadmapContext = createContext<RoadmapContextValue | null>(null)

export function RoadmapProvider({ children }: { children: ReactNode }) {
  const months = useMemo(() => getRoadmapMonths(), [])

  const [statuses, setStatuses] = useState<StatusMap>(() => read<StatusMap>(K_STATUS, {}))
  const [completionDates, setCompletionDates] = useState<Record<string, string>>(() =>
    read<Record<string, string>>(K_DATES, {}),
  )
  const [sessions, setSessions] = useState<StudySession[]>(() => read<StudySession[]>(K_SESSIONS, []))
  const [notes, setNotes] = useState<Record<string, string>>(() => read<Record<string, string>>(K_NOTES, {}))
  const [weeklyCheckpoints, setWeeklyCheckpoints] = useState<Record<string, WeeklyCheckpoint>>(() =>
    read<Record<string, WeeklyCheckpoint>>(K_WEEK_CP, {}),
  )
  const [monthlyCheckpoints, setMonthlyCheckpoints] = useState<Record<string, MonthlyCheckpoint>>(() =>
    read<Record<string, MonthlyCheckpoint>>(K_MONTH_CP, {}),
  )
  const [algorithmLog, setAlgorithmLog] = useState<AlgorithmEntry[]>(() =>
    read<AlgorithmEntry[]>(K_ALGOS, []),
  )
  const [reflection, setReflectionState] = useState<Reflection>(() =>
    read<Reflection>(K_REFLECTION, EMPTY_REFLECTION),
  )

  const setTaskStatus = useCallback((taskId: string, status: TaskStatus) => {
    setStatuses((prev) => {
      const next = { ...prev }
      if (status === 'todo') delete next[taskId]
      else next[taskId] = status
      write(K_STATUS, next)
      return next
    })
    setCompletionDates((prev) => {
      const next = { ...prev }
      if (status === 'completed') next[taskId] = new Date().toISOString()
      else delete next[taskId]
      write(K_DATES, next)
      return next
    })
  }, [])

  const taskStatus = useCallback((taskId: string): TaskStatus => statuses[taskId] ?? 'todo', [statuses])

  const addSession = useCallback((durationMinutes: number, taskId?: string, startedAt?: string) => {
    if (durationMinutes <= 0) return
    const endedAt = new Date().toISOString()
    const session: StudySession = {
      id: `s-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      startedAt: startedAt ?? new Date(Date.now() - durationMinutes * 60_000).toISOString(),
      endedAt,
      durationMinutes,
    }
    if (taskId) session.taskId = taskId
    setSessions((prev) => {
      const next = [...prev, session]
      write(K_SESSIONS, next)
      return next
    })
  }, [])

  const setNote = useCallback((weekId: string, text: string) => {
    setNotes((prev) => {
      const next = { ...prev }
      if (text.trim()) next[weekId] = text
      else delete next[weekId]
      write(K_NOTES, next)
      return next
    })
  }, [])

  const setWeeklyCheckpoint = useCallback(
    (weekId: string, cp: Omit<WeeklyCheckpoint, 'completedAt'>) => {
      setWeeklyCheckpoints((prev) => {
        const next = { ...prev, [weekId]: { ...cp, completedAt: new Date().toISOString() } }
        write(K_WEEK_CP, next)
        return next
      })
    },
    [],
  )

  const clearWeeklyCheckpoint = useCallback((weekId: string) => {
    setWeeklyCheckpoints((prev) => {
      const next = { ...prev }
      delete next[weekId]
      write(K_WEEK_CP, next)
      return next
    })
  }, [])

  const setMonthlyCheckpoint = useCallback(
    (monthId: string, cp: Omit<MonthlyCheckpoint, 'completedAt'>) => {
      setMonthlyCheckpoints((prev) => {
        const next = { ...prev, [monthId]: { ...cp, completedAt: new Date().toISOString() } }
        write(K_MONTH_CP, next)
        return next
      })
    },
    [],
  )

  const clearMonthlyCheckpoint = useCallback((monthId: string) => {
    setMonthlyCheckpoints((prev) => {
      const next = { ...prev }
      delete next[monthId]
      write(K_MONTH_CP, next)
      return next
    })
  }, [])

  const addAlgorithm = useCallback((category: string) => {
    setAlgorithmLog((prev) => {
      const next = [
        ...prev,
        {
          id: `a-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          category,
          date: toDayKey(new Date()),
        },
      ]
      write(K_ALGOS, next)
      return next
    })
  }, [])

  const removeAlgorithm = useCallback((id: string) => {
    setAlgorithmLog((prev) => {
      const next = prev.filter((a) => a.id !== id)
      write(K_ALGOS, next)
      return next
    })
  }, [])

  const setReflection = useCallback((value: Reflection) => {
    setReflectionState(value)
    write(K_REFLECTION, value)
  }, [])

  const weekProgress = useCallback((week: RoadmapWeek) => calcWeekProgress(week, statuses), [statuses])
  const monthProgress = useCallback((month: RoadmapMonth) => calcMonthProgress(month, statuses), [statuses])
  const overallProgress = useMemo(() => overallRoadmapProgress(months, statuses), [months, statuses])
  const currentWeek = useMemo(() => findCurrentWeek(months, statuses), [months, statuses])
  const currentMonth = useMemo(() => findCurrentMonth(months, statuses), [months, statuses])

  const todayTasks = useMemo(() => {
    if (!currentWeek) return []
    return generateWeekTasks(currentWeek).filter((t) => {
      const s = statuses[t.id]
      return s !== 'completed' && s !== 'skipped'
    })
  }, [currentWeek, statuses])

  const totalStudyMinutes = useMemo(() => calcTotalStudyMinutes(sessions), [sessions])
  const completedTasks = useMemo(() => completedTasksCount(statuses), [statuses])
  const completedProjects = useMemo(() => completedProjectsCount(months, statuses), [months, statuses])
  const streak = useMemo(() => streakDays(completionDates, sessions), [completionDates, sessions])

  const weekComplete = useCallback(
    (week: RoadmapWeek) => isWeekComplete(week, statuses, weeklyCheckpoints),
    [statuses, weeklyCheckpoints],
  )
  const monthComplete = useCallback(
    (month: RoadmapMonth) => isMonthComplete(month, statuses, weeklyCheckpoints, monthlyCheckpoints),
    [statuses, weeklyCheckpoints, monthlyCheckpoints],
  )

  const completedWeeksCount = useMemo(
    () => months.reduce((n, m) => n + m.weeks.filter((w) => weekComplete(w)).length, 0),
    [months, weekComplete],
  )
  const completedMonthsCount = useMemo(
    () => months.filter((m) => monthComplete(m)).length,
    [months, monthComplete],
  )

  const value = useMemo<RoadmapContextValue>(
    () => ({
      months,
      statuses,
      taskStatus,
      setTaskStatus,
      sessions,
      addSession,
      notes,
      setNote,
      weeklyCheckpoints,
      setWeeklyCheckpoint,
      clearWeeklyCheckpoint,
      monthlyCheckpoints,
      setMonthlyCheckpoint,
      clearMonthlyCheckpoint,
      algorithmLog,
      addAlgorithm,
      removeAlgorithm,
      reflection,
      setReflection,
      weekProgress,
      monthProgress,
      overallProgress,
      currentWeek,
      currentMonth,
      todayTasks,
      totalStudyMinutes,
      completedTasks,
      completedProjects,
      streak,
      weekComplete,
      monthComplete,
      completedWeeksCount,
      completedMonthsCount,
    }),
    [
      months,
      statuses,
      taskStatus,
      setTaskStatus,
      sessions,
      addSession,
      notes,
      setNote,
      weeklyCheckpoints,
      setWeeklyCheckpoint,
      clearWeeklyCheckpoint,
      monthlyCheckpoints,
      setMonthlyCheckpoint,
      clearMonthlyCheckpoint,
      algorithmLog,
      addAlgorithm,
      removeAlgorithm,
      reflection,
      setReflection,
      weekProgress,
      monthProgress,
      overallProgress,
      currentWeek,
      currentMonth,
      todayTasks,
      totalStudyMinutes,
      completedTasks,
      completedProjects,
      streak,
      weekComplete,
      monthComplete,
      completedWeeksCount,
      completedMonthsCount,
    ],
  )

  return <RoadmapContext.Provider value={value}>{children}</RoadmapContext.Provider>
}

export function useRoadmap(): RoadmapContextValue {
  const ctx = useContext(RoadmapContext)
  if (!ctx) throw new Error('useRoadmap must be used within RoadmapProvider')
  return ctx
}
