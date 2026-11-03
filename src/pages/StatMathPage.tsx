import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { lessonPath, modulePath } from '../data/modules'
import { t } from '../data/ui'
import type { Lang, LocalizedText } from '../types'
import { renderInline } from '../utils/inlineText'
import MathStudyHub from '../components/math/MathStudyHub'

/*
 * Landing page of the Statistical Theory & Mathematics section (UniMi,
 * a.a. 2026/27). The topic list, dates and study plan come from
 * stat-math-topics.md; the lessons themselves live in src/data/statmath.
 */

const L = (uz: string, en: string): LocalizedText => ({ uz, en })

const PHASES: { phase: number; title: LocalizedText; text: LocalizedText; hours: string }[] = [
  {
    phase: 1,
    title: L('1-bosqich · Poydevor', 'Phase 1 · Foundations'),
    text: L(
      "Avval takrorlash: algebra, trigonometriya, hosila va integral, kompleks sonlar. Bular keyingi mavzularning tili.",
      'Review first: algebra, trigonometry, derivatives and integrals, complex numbers. They are the language of everything that follows.',
    ),
    hours: '15–20',
  },
  {
    phase: 2,
    title: L('2-bosqich · Kursning asosiy mavzulari', 'Phase 2 · Core course topics (Math module)'),
    text: L(
      "Prof. A. Benfenati ma'ruzalari tartibida: vektorlar → matritsalar → sistemalar → xos qiymatlar → graflar → kvadratik forma → ko'p o'zgaruvchili funksiyalar → dinamik sistemalar.",
      "In Prof. A. Benfenati's lecture order: vectors → matrices → systems → eigenvalues → graphs → quadratic forms → several variables → dynamical systems.",
    ),
    hours: '58–74',
  },
  {
    phase: 3,
    title: L('3-bosqich · Statistical Theory uchun matematika', 'Phase 3 · Mathematics for Statistical Theory'),
    text: L(
      "Kombinatorika, ehtimollik, zichlik va kutilma, maksimal ehtimollik usuli uchun log va hosila.",
      'Combinatorics, probability, densities and expectation, logs and derivatives for maximum likelihood.',
    ),
    hours: '8–10',
  },
]

const SLOTS: LocalizedText[] = [
  L('1-slot: 14-dekabr, dushanba, 9:30–12:00', 'Slot 1: Monday 14 December, 9:30–12:00'),
  L('2-slot: 15-dekabr, seshanba, 10:00–13:00', 'Slot 2: Tuesday 15 December, 10:00–13:00'),
  L('3-slot: 15-dekabr, seshanba, 15:00–16:30', 'Slot 3: Tuesday 15 December, 15:00–16:30'),
  L('4-slot: 16-dekabr, chorshanba, 9:30–11:30', 'Slot 4: Wednesday 16 December, 9:30–11:30'),
]

const EXAM: LocalizedText[] = [
  L(
    "**Math moduli:** yozma test (Mock exam bor) va exam.net orqali ko'p variantli mashqlar.",
    '**Math module:** a written test (a mock exam is available) and multiple-choice exercises on exam.net.',
  ),
  L(
    "**Statistical Theory moduli:** guruh loyihasi — ro'yxatdan tanlanadi yoki o'zingiz taklif qilasiz; bitta loyihani ko'pi bilan 2 guruh oladi.",
    '**Statistical Theory module:** a group project — chosen from the list or proposed by you; at most 2 groups per project.',
  ),
  L(
    "Umumiy tayyorgarlik: taxminan 90–110 soat (kuniga 3 soatdan 5–6 hafta). Imtihon mavzularini *Programme, bibliography and exam methods* fayli bilan tasdiqlang.",
    'Total preparation: roughly 90–110 hours (3 hours a day for 5–6 weeks). Confirm the exam topics against the *Programme, bibliography and exam methods* file.',
  ),
]

const ORDER: LocalizedText[] = [
  L('1-bosqich — taxminan 1 hafta.', 'Phase 1 — about 1 week.'),
  L('Vektorlar, matritsalar, chiziqli sistemalar, xos qiymatlar — taxminan 2 hafta.', 'Vectors, matrices, linear systems, eigenvalues — about 2 weeks.'),
  L("Graflar, kvadratik forma, ko'p o'zgaruvchili funksiyalar — taxminan 1,5 hafta.", 'Graphs, quadratic forms, several variables — about 1.5 weeks.'),
  L('Dinamik sistemalar va statistika uchun matematika — taxminan 1 hafta.', 'Dynamical systems and mathematics for statistics — about 1 week.'),
  L(
    "Har bosqichdan keyin: Exercise Session 1–5, Mock exam, exam.net, optimization, 2D differensial tenglamalar va Graph Theory mashqlari (myAriel).",
    'After every phase: Exercise Sessions 1–5, the mock exam, exam.net, the optimization, 2D differential equation and Graph Theory exercises (myAriel).',
  ),
]

const PRIORITY = L(
  "**Vaqt kam bo'lsa:** xos qiymatlar, graflar va Laplas matritsasi, ko'p o'zgaruvchili funksiyalar — kursdagi eng yangi va imtihonda eng ko'p uchraydigan mavzular.",
  '**Short on time?** Eigenvalues, graphs and the Laplacian, functions of several variables — the newest topics in the course and the ones the exam leans on most.',
)

function tx(v: LocalizedText, lang: Lang) {
  return v[lang] || v.uz
}

export default function StatMathPage() {
  const { lang, mathModules, moduleProgress, mathOverallProgress, isDone } = useApp()
  const navigate = useNavigate()

  const allLessons = mathModules.flatMap((m) => m.lessons.map((l) => ({ m, l })))
  const next = allLessons.find(({ l }) => !isDone(l.id))
  const doneCount = allLessons.filter(({ l }) => isDone(l.id)).length

  return (
    <div className="sm-page">
      <div className="breadcrumb">
        <Link to="/">{t(lang, 'home')}</Link> / {t(lang, 'smSection')}
      </div>
      <div className="hero">
        <span className="section-tag">{t(lang, 'smSectionNote')}</span>
        <h1>{t(lang, 'smSection')}</h1>
        <p>{t(lang, 'smHeroText')}</p>
        <div className="sm-progress">
          <div className="mini-bar">
            <span style={{ width: `${mathOverallProgress}%` }}></span>
          </div>
          <span className="muted small">
            {doneCount} / {allLessons.length} {t(lang, 'lessonsWord')} &middot; {mathOverallProgress}%
          </span>
        </div>
        {next && (
          <div className="continue-card">
            <div>
              <strong>{t(lang, doneCount ? 'continueTitle' : 'smStart')}</strong>
              <br />
              <span style={{ color: 'var(--text-dim)', fontSize: '.85rem' }}>
                {tx(next.m.title, lang)} &middot; {tx(next.l.title, lang)}
              </span>
            </div>
            <button className="go-btn" onClick={() => navigate(lessonPath('math', next.m.id, next.l.id))}>
              {t(lang, 'continueBtn')}
            </button>
          </div>
        )}
      </div>

      <div className="sm-info-grid">
        <section className="panel">
          <h2 className="sm-h2">{lang === 'uz' ? 'Imtihon' : 'Exam'}</h2>
          <ul className="sm-list">
            {EXAM.map((e, i) => (
              <li key={i}>{renderInline(tx(e, lang))}</li>
            ))}
          </ul>
        </section>
        <section className="panel">
          <h2 className="sm-h2">{lang === 'uz' ? 'Loyiha taqdimoti' : 'Project presentations'}</h2>
          <ul className="sm-list">
            {SLOTS.map((e, i) => (
              <li key={i}>{tx(e, lang)}</li>
            ))}
          </ul>
        </section>
      </div>

      <MathStudyHub lang={lang} />

      {PHASES.map((ph) => {
        const mods = mathModules.filter((m) => (m.phase ?? 2) === ph.phase)
        if (!mods.length) return null
        return (
          <section key={ph.phase} className="sm-phase">
            <div className="sm-phase-head">
              <h2>{tx(ph.title, lang)}</h2>
              <span className="muted small">
                ≈ {ph.hours} {lang === 'uz' ? 'soat' : 'hours'}
              </span>
            </div>
            <p className="muted small sm-phase-text">{tx(ph.text, lang)}</p>
            <div className="module-grid">
              {mods.map((m) => {
                const pct = moduleProgress(m)
                return (
                  <div className="module-card" key={m.id} onClick={() => navigate(modulePath('math', m.id))}>
                    <div className="top">
                      <span className="icon sm-glyph">{m.icon}</span>
                      <h3>{tx(m.title, lang)}</h3>
                    </div>
                    <p>{tx(m.description, lang)}</p>
                    <div className="mini-bar">
                      <span style={{ width: `${pct}%` }}></span>
                    </div>
                    <div className="meta">
                      {m.lessons.length} {t(lang, 'lessonsWord')} &middot; {pct}%
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        )
      })}

      <section className="panel sm-order">
        <h2 className="sm-h2">{lang === 'uz' ? "Tavsiya etilgan o'rganish tartibi" : 'Recommended study order'}</h2>
        <ol className="sm-list">
          {ORDER.map((e, i) => (
            <li key={i}>{tx(e, lang)}</li>
          ))}
        </ol>
        <div className="callout callout-tip">{renderInline(tx(PRIORITY, lang))}</div>
      </section>
    </div>
  )
}
