import { useLang } from '../../../i18n.jsx'

export default function MenuItemCard({ item, disabled, deleting, onEdit, onDelete }) {
  const { t } = useLang()

  return (
    <article className="card h-100 border-0 shadow-sm">
      {item.imageUrl && <img className="card-img-top" src={item.imageUrl} alt="" loading="lazy" />}
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start gap-2">
          <div>
            <div className="fine">{item.category}</div>
            <h2 className="h5 mt-1 mb-2">{item.name}</h2>
          </div>
          <strong>{new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 2,
          }).format(item.price)}</strong>
        </div>
        {item.description && <p className="fine mb-2">{item.description}</p>}
        <div className="d-flex flex-wrap gap-2 mb-3">
          <span className="badge text-bg-light">{item.veg ? t('menu.vegetarian') : t('menu.nonVegetarian')}</span>
          <span className={`badge ${item.available ? 'text-bg-success' : 'text-bg-secondary'}`}>
            {item.available ? t('menu.available') : t('menu.unavailable')}
          </span>
        </div>
        <div className="d-flex gap-2 mt-auto">
          <button className="btn btn-sm btn-outline-ink" type="button" onClick={onEdit} disabled={disabled}>{t('menu.edit')}</button>
          <button className="btn btn-sm btn-outline-danger" type="button" onClick={onDelete} disabled={disabled || deleting}>
            {deleting ? t('menu.deleting') : t('menu.delete')}
          </button>
        </div>
      </div>
    </article>
  )
}
