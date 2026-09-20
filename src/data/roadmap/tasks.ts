import type {
  LocalizedText,
  RoadmapResource,
  RoadmapTask,
  RoadmapTaskType,
  RoadmapWeek,
} from '../../types'

/**
 * Day template derived from spec §4 (the standard 75-minute session) and §27
 * (the Monday-to-Sunday type distribution). Six study days of ~75 minutes plus
 * a lighter Sunday review gives ~8h15m per week, inside the spec's 7-10.5h band.
 *
 * A type may appear at most once per day: task ids are `${week.id}-d${day}-${type}`,
 * so duplicates within a day would collide.
 */
interface DaySlot {
  day: number
  type: RoadmapTaskType
  minutes: number
}

const BASE_TEMPLATE: DaySlot[] = [
  { day: 1, type: 'lecture', minutes: 30 },
  { day: 1, type: 'reading', minutes: 45 },
  { day: 2, type: 'lecture', minutes: 30 },
  { day: 2, type: 'coding', minutes: 45 },
  { day: 3, type: 'reading', minutes: 40 },
  { day: 3, type: 'exercise', minutes: 35 },
  { day: 4, type: 'coding', minutes: 50 },
  { day: 4, type: 'exercise', minutes: 25 },
  { day: 5, type: 'coding', minutes: 45 },
  { day: 5, type: 'review', minutes: 30 },
]

/** Saturday: a project block when the week ships a project, otherwise practice. */
const SATURDAY_PROJECT: DaySlot[] = [{ day: 6, type: 'project', minutes: 75 }]
const SATURDAY_PRACTICE: DaySlot[] = [
  { day: 6, type: 'coding', minutes: 45 },
  { day: 6, type: 'exercise', minutes: 30 },
]

/** Sunday: review / rest (spec §4, §27). */
const SUNDAY: DaySlot[] = [{ day: 7, type: 'review', minutes: 45 }]

const TYPE_LABEL: Record<RoadmapTaskType, LocalizedText> = {
  lecture: { uz: "Ma'ruza", en: 'Lecture' },
  reading: { uz: "O'qish", en: 'Reading' },
  coding: { uz: 'Kod yozish', en: 'Coding' },
  exercise: { uz: 'Mashq', en: 'Exercise' },
  project: { uz: 'Loyiha', en: 'Project' },
  review: { uz: 'Takrorlash', en: 'Review' },
}

export const DAY_NAMES: LocalizedText[] = [
  { uz: 'Dushanba', en: 'Monday' },
  { uz: 'Seshanba', en: 'Tuesday' },
  { uz: 'Chorshanba', en: 'Wednesday' },
  { uz: 'Payshanba', en: 'Thursday' },
  { uz: 'Juma', en: 'Friday' },
  { uz: 'Shanba', en: 'Saturday' },
  { uz: 'Yakshanba', en: 'Sunday' },
]

export function dayName(day: number): LocalizedText {
  return DAY_NAMES[day - 1] ?? DAY_NAMES[0]
}

export function taskTypeLabel(type: RoadmapTaskType): LocalizedText {
  return TYPE_LABEL[type]
}

/** The resource a slot of this type should send the learner to, if there is one. */
function resourceFor(week: RoadmapWeek, type: RoadmapTaskType): RoadmapResource | undefined {
  if (!week.resources.length) return undefined
  const pick = (...kinds: string[]) => week.resources.find((r) => kinds.includes(r.type))
  switch (type) {
    case 'lecture':
      return pick('course') ?? week.resources[0]
    case 'reading':
      return pick('book', 'documentation') ?? week.resources[0]
    case 'coding':
    case 'exercise':
      return pick('tool', 'documentation') ?? week.resources[0]
    default:
      return undefined
  }
}

/**
 * Derive a week's day-by-day task list from the curriculum data. Pure and
 * deterministic: the same week always yields the same ids, order and minutes,
 * which is what lets task status live in localStorage keyed by id alone.
 */
export function generateWeekTasks(week: RoadmapWeek): RoadmapTask[] {
  const slots: DaySlot[] = [
    ...BASE_TEMPLATE,
    ...(week.project ? SATURDAY_PROJECT : SATURDAY_PRACTICE),
    ...SUNDAY,
  ]

  const topics = week.topics
  let topicCursor = 0
  let practiceCursor = 0

  return slots.map((slot) => {
    const id = `${week.id}-d${slot.day}-${slot.type}`

    let title: LocalizedText
    if (slot.type === 'project' && week.project) {
      title = {
        uz: `${TYPE_LABEL.project.uz}: ${week.project.title.uz}`,
        en: `${TYPE_LABEL.project.en}: ${week.project.title.en}`,
      }
    } else if (slot.day === 7) {
      title = {
        uz: 'Haftalik takrorlash va checkpoint',
        en: 'Weekly review and checkpoint',
      }
    } else if (topics.length) {
      const topic = topics[topicCursor % topics.length]
      topicCursor++
      title = {
        uz: `${TYPE_LABEL[slot.type].uz}: ${topic.uz}`,
        en: `${TYPE_LABEL[slot.type].en}: ${topic.en}`,
      }
    } else {
      title = {
        uz: `${TYPE_LABEL[slot.type].uz}: ${week.title.uz}`,
        en: `${TYPE_LABEL[slot.type].en}: ${week.title.en}`,
      }
    }

    // What to actually do in this slot. A title alone is only "<type>: <topic>",
    // which repeats verbatim all week when a week has a single topic.
    let detail: LocalizedText | undefined
    const resource = resourceFor(week, slot.type)
    if (slot.type === 'project' && week.project) {
      detail = {
        uz: week.project.requirements[0]?.label.uz,
        en: week.project.requirements[0]?.label.en,
      } as LocalizedText
      if (!detail.uz) detail = undefined
    } else if (slot.day === 7) {
      detail = week.done ?? {
        uz: 'Haftaning mavzularini qayta ko\'rib chiqing va checkpointni to\'ldiring.',
        en: "Go back over the week's topics and fill in the checkpoint.",
      }
    } else if (slot.type === 'review') {
      // The mid-week review has no resource of its own; the useful thing to do
      // is measure yourself against what the week set out to teach.
      detail = week.goal
    } else if ((slot.type === 'coding' || slot.type === 'exercise') && week.practice?.length) {
      const item = week.practice[practiceCursor % week.practice.length]
      practiceCursor++
      detail = item
    } else if (resource) {
      detail = { uz: resource.title, en: resource.title }
    }

    const task: RoadmapTask = {
      id,
      weekId: week.id,
      day: slot.day,
      title,
      type: slot.type,
      estimatedMinutes: slot.minutes,
    }
    if (resource?.url) task.url = resource.url
    if (detail) task.detail = detail
    return task
  })
}

export function weekEstimatedMinutes(week: RoadmapWeek): number {
  return generateWeekTasks(week).reduce((sum, t) => sum + t.estimatedMinutes, 0)
}

/** Group a task list by day, keeping days 1-7 in order and dropping empty days. */
export function groupTasksByDay(tasks: RoadmapTask[]): { day: number; tasks: RoadmapTask[] }[] {
  const byDay = new Map<number, RoadmapTask[]>()
  tasks.forEach((task) => {
    const list = byDay.get(task.day)
    if (list) list.push(task)
    else byDay.set(task.day, [task])
  })
  return [...byDay.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([day, dayTasks]) => ({ day, tasks: dayTasks }))
}
