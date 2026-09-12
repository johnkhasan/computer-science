// Auto-loads every module JSON file from ./modules/*.json and exposes it
// sorted by its `order` field. Dropping a new module JSON in that folder is
// enough to make it appear on the site — no manual import list to maintain.
const files = import.meta.glob('./modules/*.json', { eager: true })

let cachedModules = null

export function getModules() {
  if (cachedModules) return cachedModules
  const modules = Object.values(files).map((f) => f.default || f)
  modules.sort((a, b) => (a.order || 0) - (b.order || 0))
  cachedModules = modules
  return modules
}
