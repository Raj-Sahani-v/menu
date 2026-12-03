import { useLang } from '../i18n.jsx'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="site-footer">
      <div className="container d-flex flex-wrap justify-content-between gap-2">
        <span>{t('footer.copy')}</span>
        <span className="d-flex gap-3">
          <a href="/privacy">{t('footer.privacy')}</a><a href="/terms">{t('footer.terms')}</a><a href="/refund">{t('footer.refund')}</a>
        </span>
      </div>
    </footer>
  )
}
