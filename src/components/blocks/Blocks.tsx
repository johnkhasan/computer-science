import { renderInline, renderMath } from '../../utils/inlineText'
import type {
  Block,
  CalloutBlock,
  CodeBlock,
  DiagramBlock,
  Lang,
  ListBlock,
  MathBlock,
  ParagraphBlock,
  TableBlock,
} from '../../types'

/*
 * Lesson content block schema (see src/data/modules/00-intro.json for a full
 * worked example). Every block is one of:
 *
 *   { type: "p",  text: {uz,en} }
 *   { type: "h3", text: {uz,en} }
 *   { type: "h4", text: {uz,en} }
 *   { type: "ul", items: [{uz,en}, ...] }
 *   { type: "ol", items: [{uz,en}, ...] }
 *   { type: "code", lang: "python", code: "plain text, not localized" }
 *   { type: "table", headers: {uz:[...], en:[...]}, rows: [{uz:[...], en:[...]}] }
 *   { type: "callout", variant: "tip"|"warning"|"note", title: {uz,en}?, text: {uz,en} }
 *   { type: "diagram", caption: {uz,en}?, svg: {uz,en} }  // raw inline SVG markup
 *   { type: "math", tex: "\\int_0^1 x^2\\,dx = \\tfrac13", caption: {uz,en}? }  // display formula
 *
 * Text fields support a tiny inline markup: **bold**, *italic*, `code`, and
 * inline TeX written as \\( ... \\) (KaTeX).
 */

function Paragraph({ block, lang }: { block: ParagraphBlock; lang: Lang }) {
  return <p>{renderInline(block.text[lang] || block.text.uz)}</p>
}

function Heading({ block, lang, Tag }: { block: ParagraphBlock; lang: Lang; Tag: 'h3' | 'h4' }) {
  return <Tag>{renderInline(block.text[lang] || block.text.uz)}</Tag>
}

function ListBlockView({ block, lang, ordered }: { block: ListBlock; lang: Lang; ordered: boolean }) {
  const Tag = ordered ? 'ol' : 'ul'
  return (
    <Tag>
      {block.items.map((item, i) => (
        <li key={i}>{renderInline(item[lang] || item.uz)}</li>
      ))}
    </Tag>
  )
}

// A small corner label tells R, Python, SQL and MongoDB snippets apart, and
// marks `text` blocks as program output.
const CODE_LABELS: Record<string, string> = {
  python: 'Python',
  r: 'R',
  sql: 'SQL',
  javascript: 'MongoDB / JS',
  bash: 'shell',
}

function CodeBlockView({ block, lang }: { block: CodeBlock; lang: Lang }) {
  const label = block.lang === 'text' ? (lang === 'uz' ? 'natija' : 'output') : CODE_LABELS[block.lang || '']
  return (
    <pre className={block.lang === 'text' ? 'code-output' : undefined} data-lang={label}>
      <code>{block.code}</code>
    </pre>
  )
}

function TableBlockView({ block, lang }: { block: TableBlock; lang: Lang }) {
  const headers = block.headers[lang] || block.headers.uz
  const rows = block.rows
  return (
    <table>
      <thead>
        <tr>
          {headers.map((h, i) => (
            <th key={i}>{renderInline(h)}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, ri) => {
          const cells = row[lang] || row.uz
          return (
            <tr key={ri}>
              {cells.map((cell, ci) => (
                <td key={ci}>{renderInline(cell)}</td>
              ))}
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

const CALLOUT_LABEL: Record<NonNullable<CalloutBlock['variant']>, Record<Lang, string>> = {
  tip: { uz: 'Maslahat', en: 'Tip' },
  warning: { uz: "E'tibor bering", en: 'Warning' },
  note: { uz: 'Eslatma', en: 'Note' },
}

function Callout({ block, lang }: { block: CalloutBlock; lang: Lang }) {
  const variant = block.variant || 'note'
  const label = block.title ? block.title[lang] || block.title.uz : CALLOUT_LABEL[variant][lang]
  return (
    <div className={`callout callout-${variant}`}>
      <strong>{label}:</strong> {renderInline(block.text[lang] || block.text.uz)}
    </div>
  )
}

function DiagramBlockView({ block, lang }: { block: DiagramBlock; lang: Lang }) {
  const svg = block.svg[lang] || block.svg.uz
  return (
    <figure className="diagram-figure">
      <div className="diagram-svg" dangerouslySetInnerHTML={{ __html: svg }} />
      {block.caption && (
        <figcaption className="diagram-caption">{renderInline(block.caption[lang] || block.caption.uz)}</figcaption>
      )}
    </figure>
  )
}

function MathBlockView({ block, lang }: { block: MathBlock; lang: Lang }) {
  return (
    <figure className="math-figure">
      <div className="math-display" dangerouslySetInnerHTML={{ __html: renderMath(block.tex, true) }} />
      {block.caption && (
        <figcaption className="diagram-caption">{renderInline(block.caption[lang] || block.caption.uz)}</figcaption>
      )}
    </figure>
  )
}

export default function Blocks({ blocks, lang }: { blocks?: Block[]; lang: Lang }) {
  if (!blocks) return null
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'p':
            return <Paragraph key={i} block={block} lang={lang} />
          case 'h3':
            return <Heading key={i} block={block} lang={lang} Tag="h3" />
          case 'h4':
            return <Heading key={i} block={block} lang={lang} Tag="h4" />
          case 'ul':
            return <ListBlockView key={i} block={block} lang={lang} ordered={false} />
          case 'ol':
            return <ListBlockView key={i} block={block} lang={lang} ordered />
          case 'code':
            return <CodeBlockView key={i} block={block} lang={lang} />
          case 'table':
            return <TableBlockView key={i} block={block} lang={lang} />
          case 'callout':
            return <Callout key={i} block={block} lang={lang} />
          case 'diagram':
            return <DiagramBlockView key={i} block={block} lang={lang} />
          case 'math':
            return <MathBlockView key={i} block={block} lang={lang} />
          default:
            return null
        }
      })}
    </>
  )
}
