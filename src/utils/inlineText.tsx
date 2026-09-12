import type { ReactNode } from 'react'

// Renders a plain string that may contain a small, JSON-friendly inline markup
// so lesson content never has to embed raw HTML: **bold**, *italic*, `code`.
const TOKEN_RE = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g

export function renderInline(text?: string | null): ReactNode {
  if (!text) return null
  const parts = String(text).split(TOKEN_RE).filter((p) => p !== '')
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={i}>{part.slice(1, -1)}</code>
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={i}>{part.slice(1, -1)}</em>
    }
    return <span key={i}>{part}</span>
  })
}
