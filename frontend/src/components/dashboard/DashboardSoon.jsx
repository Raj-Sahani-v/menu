import { useLang } from '../../i18n.jsx'

export default function DashboardSoon({ title }) {
  const { t } = useLang()

  return (
    <>
      <h1 className="dash-h">{title}</h1>
      <p className="fine">{t('dash.soon')}</p>
    </>
  )
}
