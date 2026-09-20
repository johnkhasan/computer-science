import { describe, expect, it } from 'vitest'
import { getRoadmapWeek } from './index'
import { generateWeekTasks } from './tasks'

/**
 * The bug these guard against: `generateWeekTasks` built every title as
 * "<type>: <topic>" by cycling the topic list, so a week with one topic
 * produced eleven identical tasks pointing at the same URL. Week 63
 * (Replication) was the worst case and is kept here as the regression.
 */
describe('generateWeekTasks', () => {
  const week = getRoadmapWeek('month-16', 'week-63')

  it('finds the week that used to be the worst case', () => {
    expect(week).toBeDefined()
  })

  it('gives that week enough topics to fill a plan', () => {
    expect(week!.topics.length).toBeGreaterThanOrEqual(3)
    // the single topic used to be the week's own title
    expect(week!.topics.map((t) => t.uz)).not.toContain(week!.title.uz)
  })

  it('produces tasks that are not all the same', () => {
    const tasks = generateWeekTasks(week!)
    const titles = new Set(tasks.map((t) => t.title.uz))
    expect(tasks.length).toBeGreaterThan(5)
    expect(titles.size).toBeGreaterThan(tasks.length / 2)
  })

  it('tells the learner what to do in each slot', () => {
    const tasks = generateWeekTasks(week!)
    const withDetail = tasks.filter((t) => t.detail?.uz && t.detail?.en)
    expect(withDetail.length).toBe(tasks.length)
  })

  it('ends the week on its definition of done', () => {
    const tasks = generateWeekTasks(week!)
    const sunday = tasks.find((t) => t.day === 7)
    expect(sunday?.detail?.uz).toBe(week!.done.uz)
  })

  it('sends study slots to a real resource', () => {
    const tasks = generateWeekTasks(week!)
    const linked = tasks.filter((t) => t.url)
    expect(linked.length).toBeGreaterThan(0)
    for (const t of linked) expect(t.url).toMatch(/^https:\/\//)
  })
})
