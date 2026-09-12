import type { Module, ModuleIndexEntry } from '../types'
import indexData from './modulesIndex.json'

// Non-eager glob: each entry is a function returning a dynamic import — the
// full module JSON (blocks/keyTerms/exercises/quiz for every lesson) is only
// fetched and parsed when a lesson in that module is actually opened.
const moduleLoaders = import.meta.glob('./modules/*.json') as Record<
  string,
  () => Promise<{ default: Module }>
>

const moduleCache = new Map<string, Module>()

let cachedIndex: ModuleIndexEntry[] | null = null

export function getModulesIndex(): ModuleIndexEntry[] {
  if (!cachedIndex) {
    cachedIndex = (indexData as ModuleIndexEntry[]).slice().sort((a, b) => a.order - b.order)
  }
  return cachedIndex
}

export function getModuleIndexEntry(moduleId: string): ModuleIndexEntry | undefined {
  return getModulesIndex().find((m) => m.id === moduleId)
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

export async function loadModuleById(moduleId: string): Promise<Module | undefined> {
  const entry = getModuleIndexEntry(moduleId)
  if (!entry) return undefined
  return loadModule(entry.file)
}

/** Synchronous cache peek — lets a component skip the loading flash when the
 * module's content was already fetched during this session. */
export function getCachedModuleById(moduleId: string): Module | undefined {
  const entry = getModuleIndexEntry(moduleId)
  if (!entry) return undefined
  return moduleCache.get(entry.file)
}
