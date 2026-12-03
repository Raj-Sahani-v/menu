import { useLang } from '../../i18n.jsx'

export default function BenefitsSection() {
  const { t } = useLang()

  return (
    <section className="block alt">
      <div className="container">
        <div className="row g-5">
          <div className="col-md-6"><h2>{t('sec.title')}</h2><p>{t('sec.text')}</p></div>
          <div className="col-md-6"><h2>{t('lang.title')}</h2><p>{t('lang.text')}</p></div>
        </div>
      </div>
    </section>
  )
}
