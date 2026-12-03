import { useLang } from '../../i18n.jsx'

export default function HowItWorksSection() {
  const { t } = useLang()

  return (
    <section id="kaise" className="block">
      <div className="container">
        <h2>{t('how.title')}</h2>
        <ol className="steps">
          {t('how.steps').map(([heading, description], index) => (
            <li key={index}><strong>{heading}</strong><span>{description}</span></li>
          ))}
        </ol>
      </div>
    </section>
  )
}
