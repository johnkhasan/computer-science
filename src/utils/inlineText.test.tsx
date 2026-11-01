import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { renderInline } from './inlineText'

const html = (s: string | null | undefined) => renderToStaticMarkup(<>{renderInline(s)}</>)

describe('renderInline', () => {
  it('returns nothing for empty input', () => {
    expect(renderInline('')).toBeNull()
    expect(renderInline(null)).toBeNull()
    expect(renderInline(undefined)).toBeNull()
  })

  it('leaves plain text alone', () => {
    expect(html('oddiy matn')).toContain('oddiy matn')
    expect(html('oddiy matn')).not.toContain('<strong>')
  })

  it('renders the three tokens', () => {
    expect(html('**qalin**')).toContain('<strong>')
    expect(html('*qiya*')).toContain('<em>')
    expect(html('`kod`')).toContain('<code>')
  })

  it('shows code content verbatim', () => {
    expect(html('`a ** b`')).toContain('a ** b')
  })

  // The course has ~780 bold spans wrapping a code span. Before nesting was
  // supported these rendered with the backticks visible.
  it('renders code nested inside bold', () => {
    const out = html('**`git add`**')
    expect(out).toContain('<strong>')
    expect(out).toContain('<code>')
    expect(out).toContain('git add')
    expect(out).not.toContain('`')
  })

  it('renders code nested inside italic', () => {
    const out = html('*`dist[u]` yakuniy*')
    expect(out).toContain('<em>')
    expect(out).toContain('<code>')
    expect(out).not.toContain('`')
  })

  it('renders bold text that merely contains a code span', () => {
    const out = html('**obyekt fayllar (`.o`)**')
    expect(out).toContain('<strong>')
    expect(out).toContain('<code>')
    expect(out).not.toContain('`')
  })

  it('keeps a lone asterisk as literal text', () => {
    expect(html('a * b')).toContain('a * b')
  })

  it('handles several tokens in one string', () => {
    const out = html('**bir** va *ikki* va `uch`')
    expect(out).toContain('<strong>')
    expect(out).toContain('<em>')
    expect(out).toContain('<code>')
  })

  // The stat-math section writes inline formulas as \( ... \).
  it('typesets inline math with KaTeX', () => {
    const out = html('hosila \\(f\'(x)=2x\\) ga teng')
    expect(out).toContain('class="katex"')
    expect(out).not.toContain('\\(')
  })

  it('does not read * inside math as italic', () => {
    const out = html('\\(a*b\\) va \\(c*d\\)')
    expect(out).not.toContain('<em>')
    expect(out.match(/class="katex"/g)).toHaveLength(2)
  })

  it('typesets math inside bold', () => {
    expect(html('**natija: \\(x^2\\)**')).toMatch(/<strong>.*class="katex"/)
  })
})
