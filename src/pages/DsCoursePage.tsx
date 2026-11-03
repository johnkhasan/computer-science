import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { lessonPath, modulePath } from '../data/modules'
import { t } from '../data/ui'
import type { Lang, LocalizedText } from '../types'
import { renderInline } from '../utils/inlineText'
import DsStudyHub from '../components/ds/DsStudyHub'

/*
 * Landing page of the Coding for Data Science and Data Management section
 * (UniMi, a.a. 2026/27). Facts come from Coding_for_DS_and_DM_Course_Brief_v2.md
 * (the course page as of 30 October 2026); anything the course page does not
 * state is shown as "not stated" rather than guessed.
 */

const L = (uz: string, en: string): LocalizedText => ({ uz, en })

const UNITS: { phase: number; title: LocalizedText; text: LocalizedText; exam: LocalizedText }[] = [
  {
    phase: 1,
    title: L('R framework', 'R framework'),
    text: L(
      "Prof.ssa Chiara Masci. R va RStudio, ma'lumot tuzilmalari, boshqaruv tuzilmalari va apply oilasi, funksiyalar, base grafika va ggplot2, tidyverse, tasodifiy sonlar, paketlar va debugging.",
      'Prof.ssa Chiara Masci. R and RStudio, data structures, control structures and the apply family, functions, base graphics and ggplot2, the tidyverse, random numbers, packages and debugging.',
    ),
    exam: L('Imtihon: 30 daqiqa', 'Exam: 30 min'),
  },
  {
    phase: 2,
    title: L('Python', 'Python'),
    text: L(
      "Prof. Kheirati Roonizi va Dr. Sergio Picascia. Python asoslari, OOP, NumPy, pandas, vizualizatsiya, scikit-learn bilan tasniflash va klasterlash — hamda Python loyihasi.",
      'Prof. Kheirati Roonizi and Dr. Sergio Picascia. Python basics, OOP, NumPy, pandas, visualisation, classification and clustering with scikit-learn — and the Python project.',
    ),
    exam: L('Imtihon: 30 daqiqa yoki loyiha', 'Exam: 30 min, or the project'),
  },
  {
    phase: 3,
    title: L("Ma'lumotlarni boshqarish (Data Management)", 'Data Management'),
    text: L(
      "Prof. Stefano Montanelli. Relyatsion model, kalitlar va cheklovlar, tranzaksiyalar, SQL (DDL, DML, so'rovlar), NoSQL va MongoDB (find va aggregation pipeline). Case study: IMDB.",
      'Prof. Stefano Montanelli. The relational model, keys and constraints, transactions, SQL (DDL, DML, queries), NoSQL and MongoDB (find and the aggregation pipeline). Case study: IMDB.',
    ),
    exam: L('Imtihon: 60 daqiqa', 'Exam: 60 min'),
  },
]

const EXAM_ROWS: { module: LocalizedText; time: string; content: LocalizedText }[] = [
  {
    module: L('R framework', 'R framework'),
    time: '30 min',
    content: L(
      "Ma'ruza va laboratoriyalar bo'yicha yopiq savollar va R skriptlari bo'yicha kod mashqlari.",
      'Closed-form exercises and code exercises on R scripts, on both the lectures and the labs.',
    ),
  },
  {
    module: L('Python', 'Python'),
    time: '30 min',
    content: L(
      "Kod parchalari bo'yicha testlar (natijani oldindan aytish) va ma'lumotlar tahlili bo'yicha ochiq savollar.",
      'Quizzes on Python code fragments (predict the output) and open questions on data analysis.',
    ),
  },
  {
    module: L('Data management', 'Data management'),
    time: '60 min',
    content: L(
      "Relyatsion modellash va NoSQL bo'yicha testlar, SQL mashqlari, MongoDB find va aggregation so'rovlari.",
      'Quizzes on relational modelling and NoSQL, SQL exercises, MongoDB find and aggregation queries.',
    ),
  },
]

const RULES: LocalizedText[] = [
  L(
    "Yagona yozma integratsiyalashgan imtihon. Imtihondan oldin qaysi qismlarni topshirishingizni e'lon qilasiz.",
    'One integrated written exam. You declare beforehand which parts you will take.',
  ),
  L(
    "Faqat **yakuniy bahoni** qabul yoki rad etish mumkin, alohida modulni emas. Topshirilgan modullarni \"muzlatish\" uchun prof. Montanelli roziligi kerak.",
    'You accept or reject **only the final grade**, never a single module. Freezing passed modules needs prof. Montanelli’s approval.',
  ),
  L(
    "R va Data Management faqat yozma, faqat oddiy sessiyalarda. Python ma'ruzalaridagi Wooclap testlari baholanmaydi.",
    'R and Data Management are written only, in the ordinary sessions only. Wooclap quizzes in Python lectures are not graded.',
  ),
  L(
    "Kurs sahifasida **ko'rsatilmagan**: yozma imtihon sanasi, o'tish bali, modullar vazni, eslatmalarga ruxsat, ro'yxatdan o'tish muddati. Ularni e'lonlar taxtasi va universitet tizimidan tekshiring.",
    '**Not stated** on the course page: the written exam date, the passing mark, module weights, whether notes are allowed, the registration deadline. Check the noticeboard and the university system.',
  ),
]

const DATES: { when: LocalizedText; what: LocalizedText }[] = [
  { when: L('3–4-noyabr', '3–4 Nov'), what: L('MongoDB aggregation pipeline', 'MongoDB aggregation pipeline') },
  { when: L('5-noyabr', '5 Nov'), what: L('Python lab: data manipulation (G09)', 'Python lab: data manipulation (G09)') },
  {
    when: L('9, 16, 23-noyabr', '9, 16, 23 Nov'),
    what: L('Python nazariya va lab: scientific computing, vizualizatsiya, Streamlit', 'Python theory and labs: scientific computing, visualisation, Streamlit'),
  },
  {
    when: L('Noyabr (sana e’lon qilinadi)', 'November (TBA)'),
    what: L('Loyiha ro‘yxatdan o‘tish formasi; o‘qituvchini GitHub reposiga taklif qilish', 'Project registration form; invite the instructor to the GitHub repo'),
  },
  { when: L('**30-noyabr, 23:59 CET**', '**30 Nov, 23:59 CET**'), what: L('**Python loyihasi muddati** (oxirgi commit)', '**Python project deadline** (last commit)') },
  { when: L('1, 2 yoki 3-dekabr', '1, 2 or 3 Dec'), what: L('Loyiha himoyasi (5–10 daqiqa taqdimot + savollar)', 'Project evaluation (5–10 min presentation + questions)') },
  { when: L('Dekabr (sana ko‘rsatilmagan)', 'December (not stated)'), what: L('Yozma imtihon: R 30 + Python 30 + DM 60 daqiqa', 'Written exam: R 30 + Python 30 + DM 60 min') },
]

const PRIORITY = L(
  "**Vaqt kam bo'lsa:** SQL (JOIN, GROUP BY/HAVING, ichki so'rovlar) va MongoDB aggregation — 60 daqiqalik eng og'ir modul; Python kod natijasini aytish (mutable obyektlar, slicing, dict); R vektorlar, indekslash va apply oilasi.",
  '**Short on time?** SQL (JOIN, GROUP BY/HAVING, subqueries) and the MongoDB aggregation pipeline — the heaviest 60-minute module; predicting Python output (mutability, slicing, dicts); R vectors, indexing and the apply family.',
)

function tx(v: LocalizedText, lang: Lang) {
  return v[lang] || v.uz
}

export default function DsCoursePage() {
  const { lang, dsModules, moduleProgress, dsOverallProgress, isDone } = useApp()
  const navigate = useNavigate()

  const allLessons = dsModules.flatMap((m) => m.lessons.map((l) => ({ m, l })))
  const next = allLessons.find(({ l }) => !isDone(l.id))
  const doneCount = allLessons.filter(({ l }) => isDone(l.id)).length

  return (
    <div className="sm-page">
      <div className="breadcrumb">
        <Link to="/">{t(lang, 'home')}</Link> / {t(lang, 'dsSection')}
      </div>
      <div className="hero">
        <span className="section-tag">{t(lang, 'dsSectionNote')}</span>
        <h1>Coding for Data Science and Data Management</h1>
        <p>{t(lang, 'dsHeroText')}</p>
        <div className="sm-progress">
          <div className="mini-bar">
            <span style={{ width: `${dsOverallProgress}%` }}></span>
          </div>
          <span className="muted small">
            {doneCount} / {allLessons.length} {t(lang, 'lessonsWord')} &middot; {dsOverallProgress}%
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
            <button className="go-btn" onClick={() => navigate(lessonPath('ds', next.m.id, next.l.id))}>
              {t(lang, 'continueBtn')}
            </button>
          </div>
        )}
      </div>

      <DsStudyHub lang={lang} />

      <section className="panel">
        <h2 className="sm-h2">{lang === 'uz' ? 'Yozma imtihon formati' : 'Written exam format'}</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{lang === 'uz' ? 'Modul' : 'Module'}</th>
                <th>{lang === 'uz' ? 'Vaqt' : 'Time'}</th>
                <th>{lang === 'uz' ? 'Mazmuni' : 'Content'}</th>
              </tr>
            </thead>
            <tbody>
              {EXAM_ROWS.map((r, i) => (
                <tr key={i}>
                  <td>{tx(r.module, lang)}</td>
                  <td>{r.time}</td>
                  <td>{tx(r.content, lang)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="sm-list" style={{ marginTop: 12 }}>
          {RULES.map((e, i) => (
            <li key={i}>{renderInline(tx(e, lang))}</li>
          ))}
        </ul>
      </section>

      <section className="panel">
        <h2 className="sm-h2">{lang === 'uz' ? 'Muhim sanalar' : 'Key dates'}</h2>
        <div className="table-wrap">
          <table className="ds-dates">
            <tbody>
              {DATES.map((d, i) => (
                <tr key={i}>
                  <td>{renderInline(tx(d.when, lang))}</td>
                  <td>{renderInline(tx(d.what, lang))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {UNITS.map((u) => {
        const mods = dsModules.filter((m) => (m.phase ?? 2) === u.phase)
        if (!mods.length) return null
        return (
          <section key={u.phase} className="sm-phase">
            <div className="sm-phase-head">
              <h2>{tx(u.title, lang)}</h2>
              <span className="muted small">{tx(u.exam, lang)}</span>
            </div>
            <p className="muted small sm-phase-text">{tx(u.text, lang)}</p>
            <div className="module-grid">
              {mods.map((m) => {
                const pct = moduleProgress(m)
                return (
                  <div className="module-card" key={m.id} onClick={() => navigate(modulePath('ds', m.id))}>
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
        <div className="callout callout-tip">{renderInline(tx(PRIORITY, lang))}</div>
      </section>
    </div>
  )
}
