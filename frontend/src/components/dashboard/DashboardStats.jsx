import { useLang } from '../../i18n.jsx'

export default function DashboardStats({ stats }) {
  const { t } = useLang()
  const formatMoney = (amount) => new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount || 0)
  const values = stats
    ? [stats.ordersToday, formatMoney(stats.salesToday), stats.menuItems]
    : ['—', '—', '—']

  return (
    <div className="row g-3 mb-4">
      {t('dash.stats').map((label, index) => (
        <div className="col-sm-4" key={label}>
          <div className="stat">
            <div className="fine">{label}</div>
            <div className="stat-v">{values[index]}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
