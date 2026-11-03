// Regenerates src/data/modulesIndex.json — a lightweight summary (module
// metadata + lesson id/title pairs, no lesson content) of every module JSON
// file in src/data/modules/. The app loads this index eagerly for
// navigation/progress and lazy-loads each module's full content on demand.
// Runs automatically before `dev` and `build` (see package.json).
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
// The same summary is generated for each lesson track: the CS course
// (src/data/modules -> modulesIndex.json) and the Statistical Theory &
// Mathematics section (src/data/statmath -> statmathIndex.json) and Coding for
// Data Science (src/data/dscourse -> dscourseIndex.json).
const TRACKS = [
  { dir: 'modules', out: 'modulesIndex.json' },
  { dir: 'statmath', out: 'statmathIndex.json' },
  { dir: 'dscourse', out: 'dscourseIndex.json' },
]

for (const { dir, out } of TRACKS) {
  const modulesDir = path.join(__dirname, '..', 'src', 'data', dir)
  const outFile = path.join(__dirname, '..', 'src', 'data', out)

  const files = existsSync(modulesDir)
    ? readdirSync(modulesDir)
        .filter((f) => f.endsWith('.json'))
        .sort()
    : []

  const index = files.map((file) => {
    const full = JSON.parse(readFileSync(path.join(modulesDir, file), 'utf8'))
    const entry = {
      id: full.id,
      order: full.order,
      icon: full.icon,
      title: full.title,
      description: full.description,
      file: `./${dir}/${file}`,
      lessons: (full.lessons || []).map((l) => ({ id: l.id, title: l.title })),
    }
    if (full.phase !== undefined) entry.phase = full.phase
    return entry
  })

  index.sort((a, b) => a.order - b.order)

  writeFileSync(outFile, JSON.stringify(index, null, 2) + '\n')
  console.log(`Generated ${out} — ${index.length} modules, ${index.reduce((n, m) => n + m.lessons.length, 0)} lessons.`)
}
