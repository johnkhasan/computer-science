import { useState } from 'react'
import { t } from '../../data/ui'
import type { Lang } from '../../types'

/**
 * Plain-markdown note editor for one week. Mounted with `key={weekId}` so the
 * draft initialises from props per week — no syncing effect needed.
 */
export default function WeekNotes({
  lang,
  initial,
  onSave,
}: {
  lang: Lang
  initial: string
  onSave: (text: string) => void
}) {
  const [draft, setDraft] = useState(initial)

  return (
    <section className="panel" aria-labelledby="notes-h">
      <h2 id="notes-h">{t(lang, 'rmNotesTitle')}</h2>
      <textarea
        className="notes-area"
        value={draft}
        placeholder={t(lang, 'rmNotesPlaceholder')}
        aria-label={t(lang, 'rmNotesTitle')}
        rows={10}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={() => onSave(draft)}
      />
      <div className="panel-actions">
        <button type="button" className="btn-primary" onClick={() => onSave(draft)}>
          {t(lang, 'rmSave')}
        </button>
      </div>
    </section>
  )
}
