import { useApp } from '../context/AppContext'
import { t } from '../data/ui'
import { renderInline } from '../utils/inlineText'
import type { KeyTerm } from '../types'

export default function KeyTerms({ terms }: { terms?: KeyTerm[] }) {
  const { lang } = useApp()
  if (!terms || !terms.length) return null
  return (
    <div className="key-terms">
      <h3>{t(lang, 'keyTermsHeading')}</h3>
      <dl>
        {terms.map((kt, i) => (
          <div className="key-term" key={i}>
            <dt>{renderInline(kt.term[lang] || kt.term.uz)}</dt>
            <dd>{renderInline(kt.definition[lang] || kt.definition.uz)}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
