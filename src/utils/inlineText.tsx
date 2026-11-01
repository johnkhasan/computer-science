import type { ReactNode } from 'react'
import katex from 'katex'

// Renders a plain string that may contain a small, JSON-friendly inline markup
// so lesson content never has to embed raw HTML: **bold**, *italic*, `code`,
// and inline TeX math written as \( ... \).
//
// Bold and italic are rendered recursively, so `**`git add`**` and
// `*a `code` span*` come out as bold/italic text containing real inline code
// rather than showing the backticks literally. Code spans and math spans are
// leaves: code is shown verbatim, math is typeset by KaTeX.
//
// Math is listed first in the alternation so that a `*` inside a formula is
// never taken for italic markup when the formula starts first.
const TOKEN_RE = /(\\\([\s\S]+?\\\)|\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g

export function renderMath(tex: string, displayMode: boolean): string {
  return katex.renderToString(tex, { displayMode, throwOnError: false, strict: 'ignore', output: 'html' })
}

export function renderInline(text?: string | null): ReactNode {
  if (!text) return null
  const parts = String(text).split(TOKEN_RE).filter((p) => p !== '')
  return parts.map((part, i) => {
    if (part.startsWith('\\(') && part.endsWith('\\)') && part.length > 4) {
      return <span key={i} className="math-inline" dangerouslySetInnerHTML={{ __html: renderMath(part.slice(2, -2), false) }} />
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{renderInline(part.slice(2, -2))}</strong>
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={i}>{part.slice(1, -1)}</code>
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={i}>{renderInline(part.slice(1, -1))}</em>
    }
    return <span key={i}>{part}</span>
  })
}
