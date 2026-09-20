// Reports how complete the 24-month roadmap data is.
//
// The roadmap is the course's second learning system: 24 months of external
// resources with a generated day-by-day plan. A week that lacks a goal, a
// definition of done, enough topics or real practice produces tasks that read
// "<type>: <topic>" eleven times over and tell the learner nothing, so this
// check exists to make those gaps visible rather than silent.
//
// Run: npm run check-roadmap        (add --strict to fail on any gap)
import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dir = path.join(__dirname, '..', 'src', 'data', 'roadmap', 'months')
const strict = process.argv.includes('--strict')

const MIN_TOPICS = 3
const MIN_RESOURCES = 2
const MIN_PRACTICE = 2

const both = (v) => v && typeof v.uz === 'string' && v.uz.trim() && typeof v.en === 'string' && v.en.trim()

const gaps = []
let months = 0
let weeks = 0

for (const file of readdirSync(dir).filter((f) => f.endsWith('.json')).sort()) {
  const m = JSON.parse(readFileSync(path.join(dir, file), 'utf8'))
  months++
  const where = (extra) => `${file.replace(/\.json$/, '')}${extra ? ' / ' + extra : ''}`

  if (!both(m.goal)) gaps.push([where(''), 'month goal missing'])
  if (!m.checkpointItems?.length) gaps.push([where(''), 'checkpointItems missing'])

  for (const w of m.weeks ?? []) {
    weeks++
    const id = where(w.id)
    if (!both(w.goal)) gaps.push([id, 'week goal missing'])
    if (!both(w.done)) gaps.push([id, 'definition of done missing'])
    if ((w.topics?.length ?? 0) < MIN_TOPICS) gaps.push([id, `only ${w.topics?.length ?? 0} topics`])
    if ((w.resources?.length ?? 0) < MIN_RESOURCES) gaps.push([id, `only ${w.resources?.length ?? 0} resources`])
    if ((w.practice?.length ?? 0) < MIN_PRACTICE) gaps.push([id, `only ${w.practice?.length ?? 0} practice items`])
    for (const r of w.resources ?? []) {
      if (!both(r.description)) gaps.push([id, `resource "${r.title}" has no description`])
    }
    // a single topic that merely repeats the week title carries no information
    if (w.topics?.length === 1 && w.topics[0].uz?.trim() === w.title?.uz?.trim()) {
      gaps.push([id, 'the only topic repeats the week title'])
    }
  }
}

const byKind = new Map()
for (const [, kind] of gaps) {
  const k = kind.replace(/\d+/g, 'N').replace(/"[^"]*"/, '"…"')
  byKind.set(k, (byKind.get(k) ?? 0) + 1)
}

console.log(`check-roadmap: ${months} months, ${weeks} weeks, ${gaps.length} gaps`)
for (const [kind, n] of [...byKind.entries()].sort((a, b) => b[1] - a[1])) {
  console.log(`  ${String(n).padStart(4)}  ${kind}`)
}
if (gaps.length && process.argv.includes('--list')) {
  console.log()
  for (const [where, kind] of gaps) console.log(`  ${where}: ${kind}`)
}
if (strict && gaps.length) process.exit(1)
