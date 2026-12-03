import { NavLink, Outlet, Link, Navigate } from 'react-router-dom'
import { clearAuthToken, getAuthToken } from '../api.js'
import { useLang, LangSwitch } from '../i18n.jsx'

const paths = ['/dashboard', '/dashboard/orders', '/dashboard/menu', '/dashboard/tables', '/dashboard/reports', '/dashboard/settings']

export default function Dashboard() {
  const { t } = useLang()
  if (!getAuthToken()) return <Navigate to="/login" replace />

  return (
    <div className="dash">
      <aside className="side">
        <Link className="brand" to="/">menu<span>qr</span></Link>
        <nav>
          {paths.map((to, i) => (
            <NavLink key={to} to={to} end={i === 0}>{t('dash.links')[i]}</NavLink>
          ))}
        </nav>
        <div className="lang lang-dark"><LangSwitch /></div>
        <Link to="/login" className="logout" onClick={clearAuthToken}>{t('dash.logout')}</Link>
      </aside>
      <section className="dash-main"><Outlet /></section>
    </div>
  )
}
