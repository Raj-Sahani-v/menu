import { Link, NavLink } from 'react-router-dom'
import { useLang, LangSwitch } from '../i18n.jsx'

export default function Navbar() {
  const { t } = useLang()
  return (
    <nav className="navbar navbar-expand-md site-nav">
      <div className="container">
        <Link className="brand" to="/">menu<span>qr</span></Link>
        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav" aria-label="Menu">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav ms-auto align-items-md-center gap-md-3">
            <li className="nav-item"><a className="nav-link" href="/#kaise">{t('nav.how')}</a></li>
            <li className="nav-item"><a className="nav-link" href="/#pricing">{t('nav.pricing')}</a></li>
            <li className="nav-item"><a className="nav-link" href="/#sampark">{t('nav.contact')}</a></li>
            <li className="nav-item"><LangSwitch /></li>
            <li className="nav-item"><NavLink className="nav-link" to="/login">{t('nav.login')}</NavLink></li>
            <li className="nav-item"><Link className="btn btn-saffron" to="/register">{t('nav.cta')}</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
