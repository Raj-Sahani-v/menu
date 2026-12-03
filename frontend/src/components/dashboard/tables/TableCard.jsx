import { useLang } from '../../../i18n.jsx'

export default function TableCard({ table, qr, loadingQr, disabled, onToggleQr }) {
  const { t } = useLang()

  return (
    <article className="card h-100 border-0 shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
          <div>
            <h2 className="h5 mb-1">{t('tables.table')} {table.number}</h2>
            <span className={`badge ${table.occupied ? 'text-bg-success' : 'text-bg-light'}`}>
              {table.occupied ? t('tables.occupied') : t('tables.available')}
            </span>
          </div>
          <button
            className="btn btn-sm btn-outline-ink"
            type="button"
            onClick={onToggleQr}
            disabled={loadingQr || disabled}
          >
            {loadingQr ? t('tables.qrLoading') : qr ? t('tables.hideQr') : t('tables.showQr')}
          </button>
        </div>

        {qr && (
          <div className="text-center border-top pt-3">
            <img className="img-fluid mb-2" src={qr.dataUrl} alt={`${t('tables.table')} ${table.number} QR code`} />
            <div className="d-flex flex-wrap justify-content-center gap-2">
              <a className="btn btn-sm btn-ink" href={qr.dataUrl} download={`menuqr-table-${table.number}.png`}>
                {t('tables.download')}
              </a>
              <a className="btn btn-sm btn-outline-ink" href={qr.url} target="_blank" rel="noreferrer">
                {t('tables.openMenu')}
              </a>
            </div>
          </div>
        )}
      </div>
    </article>
  )
}
