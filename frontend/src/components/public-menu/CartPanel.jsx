import { useLang } from '../../i18n.jsx'

function formatMoney(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount || 0)
}

export default function CartPanel({
  cartItems,
  total,
  needsPin,
  tableActive,
  upiId,
  paymentMethod,
  submitting,
  error,
  onAdd,
  onRemove,
  onPaymentMethodChange,
  onSubmit,
}) {
  const { t } = useLang()

  return (
    <section className="card border-0 shadow-sm public-cart">
      <div className="card-body">
        <h2 className="h4 mb-3">{t('publicMenu.cart')}</h2>
        {cartItems.length === 0 ? (
          <p className="fine mb-0">{t('publicMenu.emptyCart')}</p>
        ) : (
          <>
            <ul className="list-group list-group-flush mb-3">
              {cartItems.map(({ item, quantity }) => (
                <li className="list-group-item px-0" key={item.id}>
                  <div className="d-flex justify-content-between gap-2">
                    <div>
                      <div>{item.name}</div>
                      <div className="fine">{formatMoney(item.price * quantity)}</div>
                    </div>
                    <div className="btn-group btn-group-sm align-self-start" role="group" aria-label={`${item.name} quantity`}>
                      <button className="btn btn-outline-ink" type="button" onClick={() => onRemove(item)} aria-label={t('publicMenu.removeOne')}>−</button>
                      <span className="btn btn-outline-ink disabled" aria-live="polite">{quantity}</span>
                      <button className="btn btn-outline-ink" type="button" onClick={() => onAdd(item)} disabled={quantity >= 20} title={quantity >= 20 ? t('publicMenu.maxQty') : undefined} aria-label={t('publicMenu.addOne')}>+</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="d-flex justify-content-between fw-bold border-top pt-3 mb-3">
              <span>{t('publicMenu.total')}</span><span>{formatMoney(total)}</span>
            </div>

            {needsPin && !tableActive && <div className="alert alert-info" role="status">{t('publicMenu.tableInactive')}</div>}
            <form className="d-grid gap-3" onSubmit={onSubmit}>
              {error && <div className="alert alert-danger mb-0" role="alert">{error}</div>}
              {needsPin && (
                <div>
                  <label className="form-label" htmlFor="order-pin">{t('publicMenu.pin')}</label>
                  <input className="form-control" id="order-pin" name="pin" inputMode="numeric" pattern="[0-9]{4}" maxLength={4} required />
                  <small className="fine">{t('publicMenu.pinHelp')}</small>
                </div>
              )}
              <div>
                <label className="form-label" htmlFor="customer-name">{t('publicMenu.customerName')}</label>
                <input className="form-control" id="customer-name" name="customerName" maxLength={60} autoComplete="name" />
              </div>
              <div>
                <label className="form-label" htmlFor="customer-phone">{t('publicMenu.customerPhone')}</label>
                <input className="form-control" id="customer-phone" name="customerPhone" type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} autoComplete="tel" />
              </div>
              <div>
                <label className="form-label" htmlFor="order-note">{t('publicMenu.orderNote')}</label>
                <textarea className="form-control" id="order-note" name="note" rows="2" maxLength={200} />
              </div>

              <fieldset>
                <legend className="form-label">{t('publicMenu.paymentMethod')}</legend>
                <label className="form-check mb-2">
                  <input className="form-check-input" type="radio" name="paymentMethod" value="counter" checked={paymentMethod === 'counter'} onChange={() => onPaymentMethodChange('counter')} />
                  <span className="form-check-label">{t('publicMenu.payAtCounter')}</span>
                </label>
                {upiId ? (
                  <label className="form-check">
                    <input className="form-check-input" type="radio" name="paymentMethod" value="upi" checked={paymentMethod === 'upi'} onChange={() => onPaymentMethodChange('upi')} />
                    <span className="form-check-label">{t('publicMenu.payWithUpi')}</span>
                  </label>
                ) : (
                  <p className="fine mb-0">{t('publicMenu.upiNotConfigured')}</p>
                )}
              </fieldset>

              <button className="btn btn-ink" type="submit" disabled={submitting || (needsPin && !tableActive)}>
                {submitting ? t('publicMenu.placingOrder') : t('publicMenu.placeOrder')}
              </button>
            </form>
          </>
        )}
      </div>
    </section>
  )
}
