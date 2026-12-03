import { useLang } from '../../i18n.jsx'

export default function PublicMenuItem({ item, brandColor, quantity, disabled, onAdd, onRemove }) {
  const { t } = useLang()

  return (
    <article className="card h-100 border-0 shadow-sm">
      {item.imageUrl && <img className="card-img-top" src={item.imageUrl} alt="" loading="lazy" />}
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start gap-3">
          <h3 className="h5 mb-2">{item.name}</h3>
          <strong style={{ color: brandColor }}>
            {new Intl.NumberFormat('en-IN', {
              style: 'currency',
              currency: 'INR',
              maximumFractionDigits: 2,
            }).format(item.price)}
          </strong>
        </div>
        {item.description && <p className="fine mb-2">{item.description}</p>}
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
          <span className="badge text-bg-light">{item.veg ? t('publicMenu.vegetarian') : t('publicMenu.nonVegetarian')}</span>
          {!item.available && <span className="badge text-bg-secondary">{t('publicMenu.unavailable')}</span>}
          {item.available && (quantity > 0 ? (
            <div className="btn-group btn-group-sm" role="group" aria-label={`${item.name} quantity`}>
              <button className="btn btn-outline-ink" type="button" onClick={onRemove} disabled={disabled} aria-label={t('publicMenu.removeOne')}>−</button>
              <span className="btn btn-outline-ink disabled" aria-live="polite">{quantity}</span>
              <button className="btn btn-outline-ink" type="button" onClick={onAdd} disabled={disabled || quantity >= 20} title={quantity >= 20 ? t('publicMenu.maxQty') : undefined} aria-label={t('publicMenu.addOne')}>+</button>
            </div>
          ) : (
            <button className="btn btn-sm btn-outline-ink" type="button" onClick={onAdd} disabled={disabled}>
              {t('publicMenu.add')}
            </button>
          ))}
        </div>
      </div>
    </article>
  )
}
