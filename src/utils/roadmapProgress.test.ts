import { describe, expect, it } from 'vitest'
import { generateWeekTasks, groupTasksByDay, weekEstimatedMinutes } from '../data/roadmap/tasks'
import {
  monthProgress,
  overallRoadmapProgress,
  streakDays,
  weekProgress,
  type StatusMap,
} from './roadmapProgress'
import type { RoadmapMonth, RoadmapWeek, StudySession } from '../types'

const lt = (s: string) => ({ uz: s, en: s })

function makeWeek(id: string, monthId: string, order: number, withProject = false): RoadmapWeek {
  const week: RoadmapWeek = {
    id,
    order,
    monthId,
    title: lt(`Week ${id}`),
    goal: lt('Be able to do the thing'),
    done: lt('The thing exists and runs'),
    topics: [lt('Topic A'), lt('Topic B')],
    resources: [
      { title: 'Course', type: 'course', url: 'https://example.com/course', free: true },
      { title: 'Book', type: 'book', url: 'https://example.com/book', free: false },
    ],
    hasCheckpoint: true,
  }
  if (withProject) {
    week.project = {
      id: `project-${id}`,
      title: lt('Demo project'),
      technologies: ['C'],
      requirements: [{ label: lt('Do the thing') }],
    }
  }
  return week
}

function makeMonth(id: string, order: number, weeks: RoadmapWeek[]): RoadmapMonth {
  return { id, order, title: lt(`Month ${order}`), goal: lt('Goal'), weeks }
}

const completeAll = (week: RoadmapWeek): StatusMap =>
  Object.fromEntries(generateWeekTasks(week).map((t) => [t.id, 'completed' as const]))

describe('generateWeekTasks', () => {
  const plain = makeWeek('week-01', 'month-01', 1)
  const withProject = makeWeek('week-04', 'month-01', 4, true)

  it('covers all seven days', () => {
    const days = groupTasksByDay(generateWeekTasks(plain)).map((d) => d.day)
    expect(days).toEqual([1, 2, 3, 4, 5, 6, 7])
  })

  it('produces deterministic, unique ids in the documented shape', () => {
    const first = generateWeekTasks(plain)
    const second = generateWeekTasks(plain)
    expect(first).toEqual(second)
    expect(new Set(first.map((t) => t.id)).size).toBe(first.length)
    first.forEach((task) => {
      expect(task.id).toBe(`${plain.id}-d${task.day}-${task.type}`)
      expect(task.weekId).toBe(plain.id)
    })
  })

  it('turns Saturday into a project block only when the week has a project', () => {
    const saturday = (w: RoadmapWeek) => generateWeekTasks(w).filter((t) => t.day === 6)
    expect(saturday(plain).map((t) => t.type)).toEqual(['coding', 'exercise'])
    expect(saturday(withProject).map((t) => t.type)).toEqual(['project'])
    expect(saturday(withProject)[0].title.en).toContain('Demo project')
  })

  it('keeps Sunday as a single review task', () => {
    const sunday = generateWeekTasks(plain).filter((t) => t.day === 7)
    expect(sunday).toHaveLength(1)
    expect(sunday[0].type).toBe('review')
  })

  it('budgets the same total time either way, inside the spec 7-10.5h band', () => {
    expect(weekEstimatedMinutes(plain)).toBe(495)
    expect(weekEstimatedMinutes(withProject)).toBe(495)
    expect(weekEstimatedMinutes(plain)).toBeGreaterThanOrEqual(7 * 60)
    expect(weekEstimatedMinutes(plain)).toBeLessThanOrEqual(10.5 * 60)
  })

  it('bilingualises every title and attaches resource urls where relevant', () => {
    generateWeekTasks(plain).forEach((task) => {
      expect(task.title.uz.length).toBeGreaterThan(0)
      expect(task.title.en.length).toBeGreaterThan(0)
    })
    const lecture = generateWeekTasks(plain).find((t) => t.type === 'lecture')
    expect(lecture?.url).toBe('https://example.com/course')
    const reading = generateWeekTasks(plain).find((t) => t.type === 'reading')
    expect(reading?.url).toBe('https://example.com/book')
  })

  it('still generates tasks for a week with no topics or resources', () => {
    const bare: RoadmapWeek = {
      id: 'week-99',
      order: 1,
      monthId: 'month-99',
      title: lt('Bare'),
      goal: lt('Be able to do the thing'),
      done: lt('The thing exists and runs'),
      topics: [],
      resources: [],
      hasCheckpoint: true,
    }
    const tasks = generateWeekTasks(bare)
    expect(tasks.length).toBeGreaterThan(0)
    expect(tasks.every((t) => !t.url)).toBe(true)
  })
})

describe('weekProgress', () => {
  const week = makeWeek('week-01', 'month-01', 1)

  it('is 0 with no recorded status', () => {
    expect(weekProgress(week, {})).toBe(0)
  })

  it('is 100 when every task is completed', () => {
    expect(weekProgress(week, completeAll(week))).toBe(100)
  })

  it('counts only completed tasks — skipped and in-progress do not add progress', () => {
    const tasks = generateWeekTasks(week)
    const statuses: StatusMap = {
      [tasks[0].id]: 'skipped',
      [tasks[1].id]: 'in-progress',
    }
    expect(weekProgress(week, statuses)).toBe(0)
  })

  it('rounds the completed share', () => {
    const tasks = generateWeekTasks(week)
    const statuses: StatusMap = {}
    tasks.slice(0, 6).forEach((t) => {
      statuses[t.id] = 'completed'
    })
    // 6 of 13 tasks
    expect(weekProgress(week, statuses)).toBe(Math.round((6 / tasks.length) * 100))
  })
})

describe('monthProgress and overallRoadmapProgress', () => {
  const w1 = makeWeek('week-01', 'month-01', 1)
  const w2 = makeWeek('week-02', 'month-01', 2)
  const w3 = makeWeek('week-05', 'month-02', 1, true)
  const monthA = makeMonth('month-01', 1, [w1, w2])
  const monthB = makeMonth('month-02', 2, [w3])

  it('averages across every task in the month, not across weeks', () => {
    expect(monthProgress(monthA, {})).toBe(0)
    expect(monthProgress(monthA, completeAll(w1))).toBe(50)
    expect(monthProgress(monthA, { ...completeAll(w1), ...completeAll(w2) })).toBe(100)
  })

  it('spans all months for the overall figure', () => {
    const months = [monthA, monthB]
    expect(overallRoadmapProgress(months, {})).toBe(0)
    expect(overallRoadmapProgress(months, { ...completeAll(w1), ...completeAll(w2), ...completeAll(w3) })).toBe(100)

    const total = generateWeekTasks(w1).length + generateWeekTasks(w2).length + generateWeekTasks(w3).length
    const partial = overallRoadmapProgress(months, completeAll(w3))
    expect(partial).toBe(Math.round((generateWeekTasks(w3).length / total) * 100))
  })

  it('reports 0 rather than NaN when there is nothing to do', () => {
    expect(overallRoadmapProgress([], {})).toBe(0)
    expect(monthProgress(makeMonth('month-03', 3, []), {})).toBe(0)
  })
})

describe('streakDays', () => {
  const today = new Date(2026, 8, 12) // 12 Sep 2026, local time
  const day = (n: number) => new Date(2026, 8, n).toISOString()
  const noSessions: StudySession[] = []

  it('is 0 with no activity at all', () => {
    expect(streakDays({}, noSessions, today)).toBe(0)
  })

  it('counts consecutive days ending today', () => {
    const dates = { a: day(12), b: day(11), c: day(10) }
    expect(streakDays(dates, noSessions, today)).toBe(3)
  })

  it('stays alive when the last active day was yesterday', () => {
    expect(streakDays({ a: day(11), b: day(10) }, noSessions, today)).toBe(2)
  })

  it('is broken once a whole day is missed', () => {
    expect(streakDays({ a: day(10), b: day(9) }, noSessions, today)).toBe(0)
  })

  it('stops at the first gap', () => {
    const dates = { a: day(12), b: day(11), c: day(9) }
    expect(streakDays(dates, noSessions, today)).toBe(2)
  })

  it('counts several tasks completed on one day only once', () => {
    expect(streakDays({ a: day(12), b: day(12), c: day(12) }, noSessions, today)).toBe(1)
  })

  it('also counts days that only have a logged study session', () => {
    const sessions: StudySession[] = [
      { id: 's1', startedAt: day(11), endedAt: day(11), durationMinutes: 25 },
    ]
    expect(streakDays({ a: day(12) }, sessions, today)).toBe(2)
  })

  it('ignores unparseable dates', () => {
    expect(streakDays({ a: 'not-a-date' }, noSessions, today)).toBe(0)
  })
})
