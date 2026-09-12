import { NavLink } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { t } from '../data/ui'
import type { UIKey } from '../data/ui'

/** Spec §21: Home / Roadmap / Today / Progress / More on small screens. */
const ITEMS: { to: string; key: UIKey; glyph: string; end?: boolean }[] = [
  { to: '/', key: 'home', glyph: '⌂', end: true },
  { to: '/roadmap', key: 'rmSection', glyph: '◫' },
  { to: '/today', key: 'rmToday', glyph: '◉' },
  { to: '/progress', key: 'rmProgressNav', glyph: '◔' },
  { to: '/resources', key: 'rmMore', glyph: '⋯' },
]

export default function MobileNav() {
  const { lang } = useApp()
  return (
    <nav className="mobile-nav" aria-label={t(lang, 'rmSection')}>
      {ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={({ isActive }) => `mobile-nav-item${isActive ? ' active' : ''}`}
        >
          <span className="mn-glyph" aria-hidden="true">
            {item.glyph}
          </span>
          <span className="mn-label">{t(lang, item.key)}</span>
        </NavLink>
      ))}
    </nav>
  )
}
