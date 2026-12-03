import { useLang } from '../../i18n.jsx'

export default function PricingSection() {
  const { t } = useLang()

  return (
    <section id="pricing" className="block">
      <div className="container">
        <h2>{t('pricing.title')}</h2>
        <p className="fine">{t('pricing.fine')}</p>
        <div className="price-list">
          {t('pricing.plans').map(([name, price, description]) => (
            <div className="price-row" key={name}>
              <div><strong>{name}</strong><div className="fine">{description}</div></div>
              <div className="price">{price}<small>{t('pricing.per')}</small></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
