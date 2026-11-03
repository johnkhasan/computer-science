// Fails the build if any per-module content chunk is missing from the service
// worker's precache manifest.
//
// The site's promise is that the whole course works offline, which relies on
// every module chunk being precached. Workbox silently SKIPS any file larger
// than `maximumFileSizeToCacheInBytes` (default 2 MiB) without emitting an
// error, so a module that grows past the limit would stop working offline with
// nothing in the build output to say so. This check makes that failure loud.
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dist = path.join(__dirname, '..', 'dist')
const swPath = path.join(dist, 'sw.js')

if (!existsSync(swPath)) {
  console.error('check-precache: dist/sw.js not found — did the build run?')
  process.exit(1)
}

const sw = readFileSync(swPath, 'utf8')
const expected = ['modules', 'statmath', 'dscourse'].flatMap((dir) => {
  const d = path.join(__dirname, '..', 'src', 'data', dir)
  return existsSync(d)
    ? readdirSync(d)
        .filter((f) => f.endsWith('.json'))
        .map((f) => f.replace(/\.json$/, ''))
    : []
})

const chunks = readdirSync(path.join(dist, 'assets')).filter((f) => f.endsWith('.js'))
const missing = []

for (const name of expected) {
  const chunk = chunks.find((c) => c.startsWith(`${name}-`))
  if (!chunk) {
    missing.push(`${name} (no chunk emitted)`)
  } else if (!sw.includes(`assets/${chunk}`)) {
    const { size } = (await import('node:fs')).statSync(path.join(dist, 'assets', chunk))
    missing.push(`${name} -> ${chunk} (${(size / 1048576).toFixed(2)} MB, not precached)`)
  }
}

if (missing.length) {
  console.error('\ncheck-precache FAILED — these modules will not work offline:')
  for (const m of missing) console.error(`  - ${m}`)
  console.error('\nRaise workbox.maximumFileSizeToCacheInBytes in vite.config.ts,')
  console.error('or split the module, then rebuild.\n')
  process.exit(1)
}

console.log(`check-precache: all ${expected.length} module chunks are precached.`)
