// Validates the exam-prep lesson tracks: Statistical Theory & Mathematics
// (src/data/statmath, ids `sm-`) and Coding for Data Science (src/data/dscourse,
// ids `ds-`).
//
// Beyond JSON validity it checks the things that have silently broken lesson
// content before: missing translations, prose that renderInline cannot render
// (newlines, stray `*`, markdown tables), TeX that KaTeX cannot parse, and SVG
// diagrams that would not re-colour with the theme or whose markers dangle.
//
//   node scripts/check-lessons.mjs              # all modules of both tracks
//   node scripts/check-lessons.mjs sm-07-eigen  # one module (file name prefix)
//   node scripts/check-lessons.mjs ds-          # one whole track
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import katex from 'katex'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const only = process.argv[2]
const TRACKS = [
  { dir: 'statmath', prefix: 'sm-' },
  { dir: 'dscourse', prefix: 'ds-' },
]
const files = TRACKS.flatMap(({ dir, prefix }) => {
  const full = path.join(__dirname, '..', 'src', 'data', dir)
  if (!existsSync(full)) return []
  return readdirSync(full)
    .filter((f) => f.endsWith('.json') && (!only || f.startsWith(only)))
    .sort()
    .map((f) => ({ file: f, full: path.join(full, f), prefix }))
})
const CODE_LANGS = new Set(['python', 'r', 'sql', 'javascript', 'bash', 'text', 'markdown', 'json', 'toml'])

const BLOCK_TYPES = new Set(['p', 'h3', 'h4', 'ul', 'ol', 'code', 'table', 'callout', 'diagram', 'math'])
const LESSON_KEYS = ['id', 'title', 'summary', 'blocks', 'keyTerms', 'exercises', 'quiz']
const TOKEN_RE = /(\\\([\s\S]+?\\\)|\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g

const errors = []
const seenIds = new Set()
let lessons = 0
let diagrams = 0
let formulas = 0
let uzChars = 0

function err(where, msg) {
  errors.push(`${where}: ${msg}`)
}

function checkTex(where, tex) {
  formulas++
  try {
    katex.renderToString(tex, { throwOnError: true, strict: 'ignore' })
  } catch (e) {
    err(where, `KaTeX: ${String(e.message).split('\n')[0]} in "${tex.slice(0, 80)}"`)
  }
}

/** Simulate renderInline: tokenize, recurse into bold/italic, flag leftovers. */
function checkInline(where, s, { allowNewline = false } = {}) {
  if (typeof s !== 'string' || !s.trim()) return err(where, 'empty string')
  if (!allowNewline && s.includes('\n')) err(where, 'newline in renderInline text (collapses to a space)')
  if (/^\s*\|.*\|\s*$/m.test(s)) err(where, 'markdown table in prose')
  if (/&(lt|gt|amp);/.test(s)) err(where, 'HTML entity in prose (shows literally)')
  const walk = (text, depth) => {
    for (const part of text.split(TOKEN_RE).filter((p) => p !== '')) {
      if (part.startsWith('\\(') && part.endsWith('\\)') && part.length > 4) {
        checkTex(where, part.slice(2, -2))
      } else if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        walk(part.slice(2, -2), depth + 1)
      } else if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
        /* code leaf */
      } else if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
        if (depth > 0) err(where, `italic nested in bold does not render: "${part.slice(0, 40)}"`)
        if (part.includes('\\(')) err(where, `math inside italic span: "${part.slice(0, 60)}"`)
        walk(part.slice(1, -1), depth + 1)
      } else {
        if (part.includes('*')) err(where, `stray * renders literally: "${part.slice(0, 60)}"`)
        if (part.includes('`')) err(where, `stray backtick: "${part.slice(0, 60)}"`)
        if (part.includes('\\(') || part.includes('\\)')) err(where, `unbalanced \\( \\): "${part.slice(0, 60)}"`)
        if (/\$[^$]+\$/.test(part)) err(where, `$...$ math is not supported, use \\( \\): "${part.slice(0, 60)}"`)
        if (/\\[a-zA-Z]+/.test(part)) err(where, `TeX command outside \\( \\): "${part.slice(0, 60)}"`)
      }
    }
  }
  walk(s, 0)
  // Math inside bold is not tokenized as math? It is — bold recurses. Fine.
}

function loc(where, v, opts) {
  if (!v || typeof v !== 'object') return err(where, 'missing {uz,en}')
  for (const lang of ['uz', 'en']) {
    if (typeof v[lang] !== 'string' || !v[lang].trim()) err(`${where}.${lang}`, 'missing translation')
    else checkInline(`${where}.${lang}`, v[lang], opts)
  }
  if (typeof v.uz === 'string') uzChars += v.uz.length
}

function checkSvg(where, svg) {
  if (!/^\s*<svg[\s>]/.test(svg)) return err(where, 'does not start with <svg')
  const root = svg.match(/<svg[^>]*>/)[0]
  if (!/viewBox=/.test(root)) err(where, 'root <svg> has no viewBox')
  if (/\s(width|height)=/.test(root)) err(where, 'root <svg> has fixed width/height')
  if (/\s(fill|stroke)="(?!none")[^"]*"/.test(svg)) err(where, 'bare fill=/stroke= attribute (use style="fill:var(--…)")')
  if (/#[0-9a-fA-F]{3,6}\b/.test(svg.replace(/url\(#[^)]*\)/g, '').replace(/id="[^"]*"/g, '')))
    err(where, 'hard-coded hex colour (use var(--…))')
  const ids = [...svg.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])
  const dup = ids.filter((id, i) => ids.indexOf(id) !== i)
  if (dup.length) err(where, `duplicate ids: ${[...new Set(dup)].join(', ')}`)
  for (const m of svg.matchAll(/url\(#([^)]+)\)/g)) if (!ids.includes(m[1])) err(where, `url(#${m[1]}) not defined`)
  // well-formedness: balanced tags, no raw < inside text
  const stack = []
  const tagRe = /<\/?([a-zA-Z][\w:-]*)([^>]*?)(\/?)>/g
  let last = 0
  for (const m of svg.matchAll(tagRe)) {
    const between = svg.slice(last, m.index)
    if (between.includes('<') || between.includes('>')) err(where, `raw < or > in text near "${between.slice(0, 30)}"`)
    if (/&(?!(lt|gt|amp|quot|apos|#\d+|#x[0-9a-fA-F]+);)/.test(between)) err(where, `unescaped & near "${between.slice(0, 30)}"`)
    last = m.index + m[0].length
    if (m[0].startsWith('<!--')) continue
    if (m[0].startsWith('</')) {
      const top = stack.pop()
      if (top !== m[1]) return err(where, `mismatched </${m[1]}> (open: ${top})`)
    } else if (!m[3]) stack.push(m[1])
  }
  if (stack.length) err(where, `unclosed tags: ${stack.join(',')}`)
}

for (const { file, full, prefix } of files) {
  let mod
  try {
    mod = JSON.parse(readFileSync(full, 'utf8'))
  } catch (e) {
    err(file, `invalid JSON: ${e.message}`)
    continue
  }
  const W = file.replace(/\.json$/, '')
  if (mod.id !== W) err(W, `module id "${mod.id}" must equal the file name`)
  loc(`${W}.title`, mod.title)
  loc(`${W}.description`, mod.description)
  for (const [li, l] of (mod.lessons || []).entries()) {
    lessons++
    const w = `${W}#${li}(${l.id})`
    const keys = Object.keys(l)
    const expected = LESSON_KEYS.filter((k) => keys.includes(k))
    if (keys.join() !== expected.join() || keys.some((k) => !LESSON_KEYS.includes(k)))
      err(w, `key order must be ${LESSON_KEYS.join(',')} — got ${keys.join(',')}`)
    if (!new RegExp(`^${prefix}[a-z0-9-]+$`).test(l.id || '')) err(w, `lesson id must match ^${prefix}[a-z0-9-]+$`)
    if (seenIds.has(l.id)) err(w, 'duplicate lesson id')
    seenIds.add(l.id)
    loc(`${w}.title`, l.title)
    if (l.summary) for (const lang of ['uz', 'en']) {
      // summary renders as plain text, not through renderInline
      if (!l.summary[lang]) err(`${w}.summary.${lang}`, 'missing')
      else if (/[*`\\]/.test(l.summary[lang])) err(`${w}.summary.${lang}`, 'summary is plain text — no markup or TeX')
    }
    for (const [bi, b] of (l.blocks || []).entries()) {
      const wb = `${w}.blocks[${bi}:${b.type}]`
      if (!BLOCK_TYPES.has(b.type)) {
        err(wb, 'unknown block type')
        continue
      }
      if (['p', 'h3', 'h4'].includes(b.type)) loc(wb, b.text)
      else if (b.type === 'ul' || b.type === 'ol') (b.items || []).forEach((it, i) => loc(`${wb}[${i}]`, it))
      else if (b.type === 'code') {
        if (typeof b.code !== 'string' || !b.code) err(wb, 'empty code')
        else if (/&(lt|gt|amp|quot);/.test(b.code)) err(wb, 'HTML entity in code block (write the raw character)')
        if (b.lang && !CODE_LANGS.has(b.lang)) err(wb, `unknown code lang "${b.lang}"`)
      } else if (b.type === 'table') {
        const hu = b.headers?.uz || []
        const he = b.headers?.en || []
        if (!hu.length || hu.length !== he.length) err(wb, 'header width mismatch')
        hu.forEach((h, i) => checkInline(`${wb}.h.uz[${i}]`, h))
        he.forEach((h, i) => checkInline(`${wb}.h.en[${i}]`, h))
        for (const [ri, r] of (b.rows || []).entries()) {
          for (const lang of ['uz', 'en']) {
            if (!r[lang] || r[lang].length !== hu.length) err(`${wb}.row${ri}.${lang}`, 'row width mismatch')
            else r[lang].forEach((c, ci) => checkInline(`${wb}.row${ri}.${lang}[${ci}]`, c))
          }
        }
      } else if (b.type === 'callout') {
        if (b.variant && !['tip', 'warning', 'note'].includes(b.variant)) err(wb, 'bad variant')
        if (b.title) loc(`${wb}.title`, b.title)
        loc(`${wb}.text`, b.text)
      } else if (b.type === 'diagram') {
        diagrams++
        if (b.caption) loc(`${wb}.caption`, b.caption)
        for (const lang of ['uz', 'en']) checkSvg(`${wb}.svg.${lang}`, b.svg?.[lang] || '')
      } else if (b.type === 'math') {
        if (typeof b.tex !== 'string' || !b.tex.trim()) err(wb, 'empty tex')
        else checkTex(wb, b.tex)
        if (b.caption) loc(`${wb}.caption`, b.caption)
      }
    }
    for (const [i, k] of (l.keyTerms || []).entries()) {
      loc(`${w}.keyTerms[${i}].term`, k.term)
      loc(`${w}.keyTerms[${i}].definition`, k.definition)
    }
    for (const [i, ex] of (l.exercises || []).entries()) {
      loc(`${w}.exercises[${i}].prompt`, ex.prompt, { allowNewline: true })
      if (ex.hint) loc(`${w}.exercises[${i}].hint`, ex.hint)
      if (!ex.solution) err(`${w}.exercises[${i}]`, 'no worked solution')
      else loc(`${w}.exercises[${i}].solution`, ex.solution)
    }
    for (const [i, q] of (l.quiz || []).entries()) {
      loc(`${w}.quiz[${i}].q`, q.q)
      if (!Array.isArray(q.options) || q.options.length !== 4) err(`${w}.quiz[${i}]`, 'needs exactly 4 options')
      ;(q.options || []).forEach((o, oi) => loc(`${w}.quiz[${i}].options[${oi}]`, o))
      if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct > 3) err(`${w}.quiz[${i}]`, 'correct must be 0–3')
      if (q.explanation) loc(`${w}.quiz[${i}].explanation`, q.explanation)
    }
  }
}

if (errors.length) {
  console.error(`check-lessons FAILED — ${errors.length} problem(s):`)
  for (const e of errors.slice(0, 200)) console.error('  - ' + e)
  if (errors.length > 200) console.error(`  … and ${errors.length - 200} more`)
  process.exit(1)
}
console.log(
  `check-lessons: ${files.length} modules, ${lessons} lessons, ${diagrams} diagrams, ${formulas} formulas, ${(uzChars / 1000).toFixed(0)}k uz chars — OK`,
)
