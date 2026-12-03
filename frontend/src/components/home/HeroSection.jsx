import { useLang } from '../../i18n.jsx'

const cells = Array.from({ length: 121 }, (_, i) => ((i * 7 + (i % 11) * 3 + Math.floor(i / 11)) % 3 !== 0))
const finder = (r, c) => (r < 3 && c < 3) || (r < 3 && c > 7) || (r > 7 && c < 3)

function Sticker() {
  const { t } = useLang()

  return (
    <div className="sticker" aria-hidden="true">
      <div className="qr">
        {cells.map((on, i) => (
          <i key={i} className={on || finder(Math.floor(i / 11), i % 11) ? 'on' : ''} />
        ))}
      </div>
      <p className="sticker-t">{t('hero.scan')}</p>
      <p className="sticker-n">{t('hero.table')} 5</p>
    </div>
  )
}

export default function HeroSection() {
  const { t } = useLang()

  return (
    <section className="hero">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-7">
            <h1>{t('hero.h1')}</h1>
            <p className="lead-text">{t('hero.lead')}</p>
            <div className="d-flex flex-wrap gap-3 mt-4">
              <a className="btn btn-saffron btn-lg" href="#sampark">{t('hero.cta1')}</a>
              <a className="btn btn-outline-ink btn-lg" href="#kaise">{t('hero.cta2')}</a>
            </div>
            <p className="fine mt-3">{t('hero.fine')}</p>
          </div>
          <div className="col-lg-5 d-flex justify-content-center"><Sticker /></div>
        </div>
      </div>
    </section>
  )
}
