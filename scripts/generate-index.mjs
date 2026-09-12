// Regenerates src/data/modulesIndex.json — a lightweight summary (module
// metadata + lesson id/title pairs, no lesson content) of every module JSON
// file in src/data/modules/. The app loads this index eagerly for
// navigation/progress and lazy-loads each module's full content on demand.
// Runs automatically before `dev` and `build` (see package.json).
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const modulesDir = path.join(__dirname, '..', 'src', 'data', 'modules')
const outFile = path.join(__dirname, '..', 'src', 'data', 'modulesIndex.json')

const files = readdirSync(modulesDir)
  .filter((f) => f.endsWith('.json'))
  .sort()

const index = files.map((file) => {
  const full = JSON.parse(readFileSync(path.join(modulesDir, file), 'utf8'))
  return {
    id: full.id,
    order: full.order,
    icon: full.icon,
    title: full.title,
    description: full.description,
    file: `./modules/${file}`,
    lessons: (full.lessons || []).map((l) => ({ id: l.id, title: l.title })),
  }
})

index.sort((a, b) => a.order - b.order)

writeFileSync(outFile, JSON.stringify(index, null, 2) + '\n')
console.log(`Generated modulesIndex.json — ${index.length} modules, ${index.reduce((n, m) => n + m.lessons.length, 0)} lessons.`)
