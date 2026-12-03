import { useLang } from '../../../i18n.jsx'

export default function MenuItemForm({ item, submitting, onCancel, onSubmit }) {
  const { t } = useLang()

  function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)

    onSubmit({
      category: form.get('category'),
      name: form.get('name'),
      description: form.get('description'),
      price: Number(form.get('price')),
      veg: form.get('veg') === 'on',
      available: form.get('available') === 'on',
      imageUrl: form.get('imageUrl'),
      sort: Number(form.get('sort')) || 0,
    })
  }

  return (
    <section className="card border-0 shadow-sm mb-4">
      <div className="card-body">
        <h2 className="h5 mb-3">{item ? t('menu.editTitle') : t('menu.createTitle')}</h2>
        <form className="row g-3" onSubmit={handleSubmit}>
          <div className="col-md-6">
            <label className="form-label" htmlFor="menu-category">{t('menu.category')}</label>
            <input className="form-control" id="menu-category" name="category" maxLength={40} defaultValue={item?.category || ''} required />
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="menu-name">{t('menu.name')}</label>
            <input className="form-control" id="menu-name" name="name" maxLength={80} defaultValue={item?.name || ''} required />
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="menu-price">{t('menu.price')}</label>
            <input className="form-control" id="menu-price" name="price" type="number" min="0" max="100000" step="0.01" defaultValue={item?.price ?? ''} required />
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="menu-sort">{t('menu.sort')}</label>
            <input className="form-control" id="menu-sort" name="sort" type="number" step="1" defaultValue={item?.sort ?? 0} />
          </div>
          <div className="col-12">
            <label className="form-label" htmlFor="menu-description">{t('menu.description')}</label>
            <textarea className="form-control" id="menu-description" name="description" rows="2" maxLength={200} defaultValue={item?.description || ''} />
          </div>
          <div className="col-12">
            <label className="form-label" htmlFor="menu-image-url">{t('menu.imageUrl')}</label>
            <input className="form-control" id="menu-image-url" name="imageUrl" type="url" defaultValue={item?.imageUrl || ''} />
          </div>
          <div className="col-12 d-flex flex-wrap gap-4">
            <div className="form-check">
              <input className="form-check-input" id="menu-veg" name="veg" type="checkbox" defaultChecked={item?.veg ?? true} />
              <label className="form-check-label" htmlFor="menu-veg">{t('menu.vegetarian')}</label>
            </div>
            <div className="form-check">
              <input className="form-check-input" id="menu-available" name="available" type="checkbox" defaultChecked={item?.available ?? true} />
              <label className="form-check-label" htmlFor="menu-available">{t('menu.available')}</label>
            </div>
          </div>
          <div className="col-12 d-flex gap-2">
            <button className="btn btn-ink" type="submit" disabled={submitting}>
              {submitting ? t('menu.saving') : item ? t('menu.saveChanges') : t('menu.create')}
            </button>
            <button className="btn btn-outline-ink" type="button" onClick={onCancel} disabled={submitting}>
              {t('menu.cancel')}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
