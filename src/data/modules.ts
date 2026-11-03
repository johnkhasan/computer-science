import type { Module, ModuleIndexEntry } from '../types'
import indexData from './modulesIndex.json'
import statMathIndexData from './statmathIndex.json'
import dsIndexData from './dscourseIndex.json'

/**
 * The site holds two lesson tracks that share one content schema and one
 * renderer but live in different folders, routes and sidebar sections:
 *
 *   - `cs`   — the in-house 16-module CS course (src/data/modules)
 *   - `math` — Statistical Theory & Mathematics exam prep (src/data/statmath)
 *   - `ds`   — Coding for Data Science & Data Management exam prep (src/data/dscourse)
 *
 * Module and lesson ids are globally unique (stat-math ids start with `sm-`, coding-for-DS ids with `ds-`),
 * so lesson completion can share the one `cs_progress` store while each track
 * computes its own percentages from its own index.
 */
export type Track = 'cs' | 'math' | 'ds'
export const TRACKS: Track[] = ['cs', 'math', 'ds']

// Non-eager glob: each entry is a function returning a dynamic import — the
// full module JSON (blocks/keyTerms/exercises/quiz for every lesson) is only
// fetched and parsed when a lesson in that module is actually opened.
const moduleLoaders = {
  ...import.meta.glob('./modules/*.json'),
  ...import.meta.glob('./statmath/*.json'),
  ...import.meta.glob('./dscourse/*.json'),
} as Record<string, () => Promise<{ default: Module }>>

const moduleCache = new Map<string, Module>()

const indexes: Record<Track, ModuleIndexEntry[] | null> = { cs: null, math: null, ds: null }
const RAW: Record<Track, ModuleIndexEntry[]> = {
  cs: indexData as ModuleIndexEntry[],
  math: statMathIndexData as ModuleIndexEntry[],
  ds: dsIndexData as ModuleIndexEntry[],
}

export function getModulesIndex(track: Track = 'cs'): ModuleIndexEntry[] {
  let idx = indexes[track]
  if (!idx) {
    idx = RAW[track].slice().sort((a, b) => a.order - b.order)
    indexes[track] = idx
  }
  return idx
}

export function getModuleIndexEntry(moduleId: string, track?: Track): ModuleIndexEntry | undefined {
  const tracks: Track[] = track ? [track] : TRACKS
  for (const tr of tracks) {
    const hit = getModulesIndex(tr).find((m) => m.id === moduleId)
    if (hit) return hit
  }
  return undefined
}

export function modulePath(track: Track, moduleId: string): string {
  return track === 'cs' ? `/module/${moduleId}` : `/${track}/${moduleId}`
}

export function lessonPath(track: Track, moduleId: string, lessonId: string): string {
  return track === 'cs' ? `/lesson/${moduleId}/${lessonId}` : `/${track}/${moduleId}/${lessonId}`
}

export function trackHomePath(track: Track): string {
  return track === 'cs' ? '/' : `/${track}`
}

/** Which track a URL belongs to — drives the sidebar tab and breadcrumbs. */
export function trackOfPath(pathname: string): Track {
  if (pathname === '/math' || pathname.startsWith('/math/')) return 'math'
  if (pathname === '/ds' || pathname.startsWith('/ds/')) return 'ds'
  return 'cs'
}

export async function loadModule(file: string): Promise<Module> {
  const cached = moduleCache.get(file)
  if (cached) return cached
  const loader = moduleLoaders[file]
  if (!loader) throw new Error(`Unknown module file: ${file}`)
  const mod = await loader()
  moduleCache.set(file, mod.default)
  return mod.default
}

export async function loadModuleById(moduleId: string, track?: Track): Promise<Module | undefined> {
  const entry = getModuleIndexEntry(moduleId, track)
  if (!entry) return undefined
  return loadModule(entry.file)
}

/** Synchronous cache peek — lets a component skip the loading flash when the
 * module's content was already fetched during this session. */
export function getCachedModuleById(moduleId: string, track?: Track): Module | undefined {
  const entry = getModuleIndexEntry(moduleId, track)
  if (!entry) return undefined
  return moduleCache.get(entry.file)
}
