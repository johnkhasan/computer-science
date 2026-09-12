import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { t } from '../data/ui'

export default function NotFoundPage() {
  const { lang } = useApp()
  return (
    <div>
      <h1>404</h1>
      <p>{t(lang, 'notFound')}</p>
      <Link
        to="/"
        className="go-btn"
        style={{ background: 'var(--accent)', color: '#fff', border: 'none', padding: '9px 16px', borderRadius: 8, display: 'inline-block' }}
      >
        {t(lang, 'goHome')}
      </Link>
    </div>
  )
}
