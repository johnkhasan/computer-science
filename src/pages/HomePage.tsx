import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { t } from '../data/ui'

export default function HomePage() {
  const { lang, modules, last, getLessonRef, moduleProgress } = useApp()
  const navigate = useNavigate()

  const lastFound = last ? getLessonRef(last.m, last.l) : null

  return (
    <div>
      <div className="hero">
        <h1>{t(lang, 'siteName')}</h1>
        <p>{t(lang, 'tagline')}</p>
        {lastFound && (
          <div className="continue-card">
            <div>
              <strong>{t(lang, 'continueTitle')}</strong>
              <br />
              <span style={{ color: 'var(--text-dim)', fontSize: '.85rem' }}>
                {lastFound.module.title[lang] || lastFound.module.title.uz} &middot;{' '}
                {lastFound.lesson.title[lang] || lastFound.lesson.title.uz}
              </span>
            </div>
            <button className="go-btn" onClick={() => navigate(`/lesson/${last!.m}/${last!.l}`)}>
              {t(lang, 'continueBtn')}
            </button>
          </div>
        )}
      </div>
      <section className="panel roadmap-promo">
        <div className="panel-head">
          <div>
            <span className="section-tag">{t(lang, 'rmSectionNote')}</span>
            <h2>{t(lang, 'rmHeroTitle')}</h2>
            <p className="muted small">{t(lang, 'rmHeroText')}</p>
          </div>
          <Link className="btn-primary" to="/roadmap">
            {t(lang, 'rmSection')}
          </Link>
        </div>
      </section>

      <section className="panel roadmap-promo sm-promo">
        <div className="panel-head">
          <div>
            <span className="section-tag">{t(lang, 'smSectionNote')}</span>
            <h2>{t(lang, 'smSection')}</h2>
            <p className="muted small">{t(lang, 'smHeroText')}</p>
          </div>
          <Link className="btn-primary" to="/math">
            {t(lang, 'smOpen')}
          </Link>
        </div>
      </section>

      <section className="panel roadmap-promo ds-promo">
        <div className="panel-head">
          <div>
            <span className="section-tag">{t(lang, 'dsSectionNote')}</span>
            <h2>{t(lang, 'dsSection')}</h2>
            <p className="muted small">{t(lang, 'dsHeroText')}</p>
          </div>
          <Link className="btn-primary" to="/ds">
            {t(lang, 'smOpen')}
          </Link>
        </div>
      </section>

      <h2 style={{ fontSize: '1.05rem', margin: '8px 0 2px' }}>{t(lang, 'modulesHeading')}</h2>
      <div className="module-grid">
        {modules.map((m) => {
          const pct = moduleProgress(m)
          const count = m.lessons.length
          return (
            <div className="module-card" key={m.id} onClick={() => navigate(`/module/${m.id}`)}>
              <div className="top">
                <span className="icon">{m.icon || '📘'}</span>
                <h3>{m.title[lang] || m.title.uz}</h3>
              </div>
              <p>{m.description ? m.description[lang] || m.description.uz : ''}</p>
              <div className="mini-bar">
                <span style={{ width: `${pct}%` }}></span>
              </div>
              <div className="meta">
                {count} {t(lang, 'lessonsWord')} &middot; {pct}%
              </div>
            </div>
          )
        })}
      </div>
      <div className="footer-note">
        {t(lang, 'siteName')} &middot; {t(lang, 'footerNote')}
      </div>
    </div>
  )
}
