import type { RoadmapMonth, RoadmapProject, RoadmapWeek } from '../../types'

// The whole 24-month curriculum is roughly the size of a single lesson file, so
// unlike src/data/modules.ts (which lazy-loads per module) it is imported
// eagerly — every page here needs cross-month aggregates anyway.
const monthModules = import.meta.glob('./months/*.json', { eager: true }) as Record<
  string,
  { default: RoadmapMonth }
>

const months: RoadmapMonth[] = Object.values(monthModules)
  .map((m) => m.default)
  .sort((a, b) => a.order - b.order)

const weeksFlat: RoadmapWeek[] = months.flatMap((m) => m.weeks)

const monthById = new Map(months.map((m) => [m.id, m]))
const weekById = new Map(weeksFlat.map((w) => [w.id, w]))

export function getRoadmapMonths(): RoadmapMonth[] {
  return months
}

export function getRoadmapMonth(id: string): RoadmapMonth | undefined {
  return monthById.get(id)
}

export function getRoadmapWeek(monthId: string, weekId: string): RoadmapWeek | undefined {
  const week = weekById.get(weekId)
  return week && week.monthId === monthId ? week : undefined
}

export function getRoadmapWeekById(weekId: string): RoadmapWeek | undefined {
  return weekById.get(weekId)
}

export function getAllRoadmapWeeksFlat(): RoadmapWeek[] {
  return weeksFlat
}

/** Global week number (1-96) — weeks are ordered per month, so this is derived
 * from position in the flat list rather than parsed out of the id. */
export function getWeekNumber(weekId: string): number {
  return weeksFlat.findIndex((w) => w.id === weekId) + 1
}

export interface ProjectWithContext {
  project: RoadmapProject
  week: RoadmapWeek
  month: RoadmapMonth
}

export function getRoadmapProjects(): ProjectWithContext[] {
  const out: ProjectWithContext[] = []
  months.forEach((month) => {
    month.weeks.forEach((week) => {
      if (week.project) out.push({ project: week.project, week, month })
    })
  })
  return out
}

export interface ResourceUsage {
  title: string
  type: string
  url: string
  free: boolean
  description?: { uz: string; en: string }
  weeks: { weekId: string; monthId: string; number: number }[]
}

/** Every resource across all 24 months, deduped by url, with back-references to
 * the weeks that use it. Month-level books are attributed to the month's first week. */
export function getAllRoadmapResources(): ResourceUsage[] {
  const byUrl = new Map<string, ResourceUsage>()

  const add = (
    res: { title: string; type: string; url: string; free: boolean; description?: { uz: string; en: string } },
    week: RoadmapWeek | undefined,
  ) => {
    let entry = byUrl.get(res.url)
    if (!entry) {
      entry = {
        title: res.title,
        type: res.type,
        url: res.url,
        free: res.free,
        description: res.description,
        weeks: [],
      }
      byUrl.set(res.url, entry)
    }
    if (!entry.description && res.description) entry.description = res.description
    if (week && !entry.weeks.some((w) => w.weekId === week.id)) {
      entry.weeks.push({ weekId: week.id, monthId: week.monthId, number: getWeekNumber(week.id) })
    }
  }

  months.forEach((month) => {
    if (month.book) add(month.book, month.weeks[0])
    month.weeks.forEach((week) => week.resources.forEach((r) => add(r, week)))
  })

  return [...byUrl.values()].sort((a, b) => a.title.localeCompare(b.title))
}
