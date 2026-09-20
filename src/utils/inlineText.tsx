import type { ReactNode } from 'react'

// Renders a plain string that may contain a small, JSON-friendly inline markup
// so lesson content never has to embed raw HTML: **bold**, *italic*, `code`.
//
// Bold and italic are rendered recursively, so `**`git add`**` and
// `*a `code` span*` come out as bold/italic text containing real inline code
// rather than showing the backticks literally. Code spans are leaves: whatever
// is between the backticks is shown verbatim, which is what a reader expects
// from code.
const TOKEN_RE = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g

export function renderInline(text?: string | null): ReactNode {
  if (!text) return null
  const parts = String(text).split(TOKEN_RE).filter((p) => p !== '')
  return parts.map((part, i) => {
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
