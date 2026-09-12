import { generateWeekTasks } from '../data/roadmap/tasks'
import type {
  LocalizedText,
  MonthlyCheckpoint,
  RoadmapMonth,
  RoadmapTaskType,
  RoadmapWeek,
  StudySession,
  TaskStatus,
  WeeklyCheckpoint,
} from '../types'

export type StatusMap = Record<string, TaskStatus>

export interface ProgressCounts {
  total: number
  completed: number
  /** completed + skipped — a skipped task is resolved, but never counts as progress. */
  resolved: number
  percent: number
}

function countTasks(taskIds: string[], statuses: StatusMap): ProgressCounts {
  const total = taskIds.length
  let completed = 0
  let resolved = 0
  taskIds.forEach((id) => {
    const s = statuses[id]
    if (s === 'completed') {
      completed++
      resolved++
    } else if (s === 'skipped') {
      resolved++
    }
  })
  return {
    total,
    completed,
    resolved,
    // Spec §2: progress is computed only from tasks the user marked completed.
    percent: total ? Math.round((completed / total) * 100) : 0,
  }
}

export function weekCounts(week: RoadmapWeek, statuses: StatusMap): ProgressCounts {
  return countTasks(generateWeekTasks(week).map((t) => t.id), statuses)
}

export function weekProgress(week: RoadmapWeek, statuses: StatusMap): number {
  return weekCounts(week, statuses).percent
}

export function monthCounts(month: RoadmapMonth, statuses: StatusMap): ProgressCounts {
  const ids = month.weeks.flatMap((w) => generateWeekTasks(w).map((t) => t.id))
  return countTasks(ids, statuses)
}

export function monthProgress(month: RoadmapMonth, statuses: StatusMap): number {
  return monthCounts(month, statuses).percent
}

export function overallCounts(months: RoadmapMonth[], statuses: StatusMap): ProgressCounts {
  const ids = months.flatMap((m) => m.weeks.flatMap((w) => generateWeekTasks(w).map((t) => t.id)))
  return countTasks(ids, statuses)
}

export function overallRoadmapProgress(months: RoadmapMonth[], statuses: StatusMap): number {
  return overallCounts(months, statuses).percent
}

/** Spec §28: a week counts as complete only when every task is resolved AND the
 * weekly checkpoint has been filled in (when the week has one). */
export function isWeekComplete(
  week: RoadmapWeek,
  statuses: StatusMap,
  checkpoints: Record<string, WeeklyCheckpoint>,
): boolean {
  const counts = weekCounts(week, statuses)
  const tasksDone = counts.total > 0 && counts.resolved === counts.total
  return tasksDone && (!week.hasCheckpoint || !!checkpoints[week.id])
}

/** Spec §28: a month is complete when all its weeks are complete and the
 * monthly checkpoint has been recorded. */
export function isMonthComplete(
  month: RoadmapMonth,
  statuses: StatusMap,
  weeklyCheckpoints: Record<string, WeeklyCheckpoint>,
  monthlyCheckpoints: Record<string, MonthlyCheckpoint>,
): boolean {
  return (
    month.weeks.every((w) => isWeekComplete(w, statuses, weeklyCheckpoints)) &&
    !!monthlyCheckpoints[month.id]
  )
}

/** The roadmap is self-paced and has no calendar dates, so "current" simply
 * means the first week that still has unresolved tasks. */
export function findCurrentWeek(months: RoadmapMonth[], statuses: StatusMap): RoadmapWeek | null {
  for (const month of months) {
    for (const week of month.weeks) {
      const counts = weekCounts(week, statuses)
      if (counts.resolved < counts.total) return week
    }
  }
  return null
}

export function findCurrentMonth(months: RoadmapMonth[], statuses: StatusMap): RoadmapMonth | null {
  const week = findCurrentWeek(months, statuses)
  if (week) return months.find((m) => m.id === week.monthId) ?? null
  return months.length ? months[months.length - 1] : null
}

export function completedTasksCount(statuses: StatusMap): number {
  return Object.values(statuses).filter((s) => s === 'completed').length
}

export function totalStudyMinutes(sessions: StudySession[]): number {
  return sessions.reduce((sum, s) => sum + (s.durationMinutes || 0), 0)
}

export function completedProjectsCount(months: RoadmapMonth[], statuses: StatusMap): number {
  let done = 0
  months.forEach((m) =>
    m.weeks.forEach((w) => {
      if (!w.project) return
      const projectTasks = generateWeekTasks(w).filter((t) => t.type === 'project')
      if (projectTasks.length && projectTasks.every((t) => statuses[t.id] === 'completed')) done++
    }),
  )
  return done
}

export function completedByType(
  months: RoadmapMonth[],
  statuses: StatusMap,
  type: RoadmapTaskType,
): number {
  let n = 0
  months.forEach((m) =>
    m.weeks.forEach((w) =>
      generateWeekTasks(w).forEach((task) => {
        if (task.type === type && statuses[task.id] === 'completed') n++
      }),
    ),
  )
  return n
}

export interface Milestone {
  monthId: string
  weekId: string
  title: LocalizedText
  kind: 'project' | 'checkpoint'
}

/** The next thing worth aiming at: the upcoming project if one is in reach,
 * otherwise finishing the current month. */
export function nextMilestone(months: RoadmapMonth[], statuses: StatusMap): Milestone | null {
  const current = findCurrentWeek(months, statuses)
  if (!current) return null
  const flat = months.flatMap((m) => m.weeks)
  const from = flat.findIndex((w) => w.id === current.id)
  for (let i = from; i < flat.length; i++) {
    const week = flat[i]
    if (week.project) {
      return { monthId: week.monthId, weekId: week.id, title: week.project.title, kind: 'project' }
    }
  }
  const month = months.find((m) => m.id === current.monthId)
  return month
    ? { monthId: month.id, weekId: current.id, title: month.title, kind: 'checkpoint' }
    : null
}

/** YYYY-MM-DD in local time — the unit a streak is counted in. */
export function toDayKey(value: string | Date): string {
  const d = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(d.getTime())) return ''
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function shiftDay(dayKey: string, delta: number): string {
  const [y, m, d] = dayKey.split('-').map(Number)
  const date = new Date(y, (m || 1) - 1, d || 1)
  date.setDate(date.getDate() + delta)
  return toDayKey(date)
}

/**
 * Consecutive days with at least one completed task or logged study session.
 * The streak is still alive if the last active day was today or yesterday;
 * otherwise it has been broken and reads 0.
 */
export function streakDays(
  completionDates: Record<string, string>,
  sessions: StudySession[],
  today: Date = new Date(),
): number {
  const active = new Set<string>()
  Object.values(completionDates).forEach((v) => {
    const key = toDayKey(v)
    if (key) active.add(key)
  })
  sessions.forEach((s) => {
    const key = toDayKey(s.endedAt || s.startedAt)
    if (key) active.add(key)
  })
  if (!active.size) return 0

  const todayKey = toDayKey(today)
  const yesterdayKey = shiftDay(todayKey, -1)

  let cursor: string
  if (active.has(todayKey)) cursor = todayKey
  else if (active.has(yesterdayKey)) cursor = yesterdayKey
  else return 0

  let streak = 0
  while (active.has(cursor)) {
    streak++
    cursor = shiftDay(cursor, -1)
  }
  return streak
}

/** "8h 30m" / "45m" — used everywhere hours are shown. */
export function formatMinutes(minutes: number): string {
  const total = Math.max(0, Math.round(minutes))
  const h = Math.floor(total / 60)
  const m = total % 60
  if (!h) return `${m}m`
  if (!m) return `${h}h`
  return `${h}h ${m}m`
}

export function weeklyCheckpointAverage(cp: WeeklyCheckpoint): number {
  return (cp.understanding + cp.practice + cp.confidence) / 3
}

export function monthlyCheckpointTotal(cp: MonthlyCheckpoint): number {
  return cp.theory + cp.practice + cp.project + cp.explanation
}

export type MonthlyGrade = 'excellent' | 'good' | 'review' | 'repeat'

/** Spec §10: 90-100 excellent, 75-89 good, 60-74 review weak topics, <60 repeat. */
export function monthlyGrade(total: number): MonthlyGrade {
  if (total >= 90) return 'excellent'
  if (total >= 75) return 'good'
  if (total >= 60) return 'review'
  return 'repeat'
}

/** Optional, deliberately minimal gamification (spec §18). */
export function xpFor(completed: number, algorithms: number, projects: number, weekly: number, monthly: number): number {
  return completed * 10 + algorithms * 25 + projects * 100 + weekly * 50 + monthly * 200
}

export function levelFor(xp: number): number {
  return Math.max(1, Math.floor(xp / 500) + 1)
}
