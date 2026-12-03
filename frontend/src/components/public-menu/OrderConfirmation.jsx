import { useLang } from '../../i18n.jsx'

function formatMoney(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount || 0)
}

export default function OrderConfirmation({ order, onNewOrder }) {
  const { t } = useLang()
  const statusLabels = t('publicMenu.orderStatus')

  return (
    <section className="card border-0 shadow-sm public-cart">
      <div className="card-body text-center">
        <h2 className="h4">{t('publicMenu.orderPlaced')}</h2>
        <p className="fine">{t('publicMenu.orderNumber')} #{order.number}</p>
        <p role="status" aria-live="polite">
          {t('publicMenu.currentStatus')}: {statusLabels?.[order.status] || order.status}
        </p>
        <p className="fw-bold">{t('publicMenu.total')}: {formatMoney(order.total)}</p>
        {order.paymentMethod === 'upi' ? (
          <div className="border-top pt-3">
            <p>{t('publicMenu.upiInstructions')}</p>
            {order.paymentQrDataUrl && (
              <img className="img-fluid public-payment-qr mb-3" src={order.paymentQrDataUrl} alt={t('publicMenu.paymentQrAlt')} />
            )}
            {order.paymentUri && (
              <a className="btn btn-ink d-block mb-3" href={order.paymentUri}>{t('publicMenu.openUpiApp')}</a>
            )}
            <p className="fine">{t('publicMenu.manualVerification')}</p>
          </div>
        ) : (
          <p>{t('publicMenu.counterInstructions')}</p>
        )}
        <button className="btn btn-outline-ink mt-2" type="button" onClick={onNewOrder}>
          {t('publicMenu.newOrder')}
        </button>
      </div>
    </section>
  )
}
