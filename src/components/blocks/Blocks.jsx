import { renderInline } from '../../utils/inlineText.jsx'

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
 *
 * Text fields support a tiny inline markup: **bold**, *italic*, `code`.
 */

function Paragraph({ block, lang }) {
  return <p>{renderInline(block.text[lang] || block.text.uz)}</p>
}

function Heading({ block, lang, Tag }) {
  return <Tag>{renderInline(block.text[lang] || block.text.uz)}</Tag>
}

function ListBlock({ block, lang, ordered }) {
  const Tag = ordered ? 'ol' : 'ul'
  return (
    <Tag>
      {block.items.map((item, i) => (
        <li key={i}>{renderInline(item[lang] || item.uz)}</li>
      ))}
    </Tag>
  )
}

function CodeBlock({ block }) {
  return (
    <pre>
      <code>{block.code}</code>
    </pre>
  )
}

function TableBlock({ block, lang }) {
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

const CALLOUT_LABEL = {
  tip: { uz: 'Maslahat', en: 'Tip' },
  warning: { uz: "E'tibor bering", en: 'Warning' },
  note: { uz: 'Eslatma', en: 'Note' },
}

function Callout({ block, lang }) {
  const variant = block.variant || 'note'
  const label = block.title ? block.title[lang] || block.title.uz : (CALLOUT_LABEL[variant] || CALLOUT_LABEL.note)[lang]
  return (
    <div className={`callout callout-${variant}`}>
      <strong>{label}:</strong> {renderInline(block.text[lang] || block.text.uz)}
    </div>
  )
}

export default function Blocks({ blocks, lang }) {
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
            return <ListBlock key={i} block={block} lang={lang} ordered={false} />
          case 'ol':
            return <ListBlock key={i} block={block} lang={lang} ordered />
          case 'code':
            return <CodeBlock key={i} block={block} />
          case 'table':
            return <TableBlock key={i} block={block} lang={lang} />
          case 'callout':
            return <Callout key={i} block={block} lang={lang} />
          default:
            return null
        }
      })}
    </>
  )
}
