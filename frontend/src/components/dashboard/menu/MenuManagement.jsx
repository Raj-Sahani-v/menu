import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ApiError, apiRequest, clearAuthToken } from '../../../api.js'
import { useLang } from '../../../i18n.jsx'
import MenuItemCard from './MenuItemCard.jsx'
import MenuItemForm from './MenuItemForm.jsx'

function sortItems(items) {
  return [...items].sort((a, b) =>
    a.category.localeCompare(b.category) ||
    a.sort - b.sort ||
    a.name.localeCompare(b.name)
  )
}

export default function MenuManagement() {
  const { t } = useLang()
  const navigate = useNavigate()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState('')
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [availabilityFilter, setAvailabilityFilter] = useState('all')

  const categories = useMemo(
    () => [...new Set(items.map((item) => item.category).filter(Boolean))]
      .sort((a, b) => a.localeCompare(b)),
    [items]
  )
  const filteredItems = useMemo(() => {
    const searchTerm = search.trim().toLowerCase()

    return items.filter((item) => {
      const matchesSearch = !searchTerm || [item.name, item.category, item.description]
        .some((value) => value?.toLowerCase().includes(searchTerm))
      const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter
      const matchesAvailability = availabilityFilter === 'all' ||
        (availabilityFilter === 'available' ? item.available : !item.available)

      return matchesSearch && matchesCategory && matchesAvailability
    })
  }, [items, search, categoryFilter, availabilityFilter])

  const showError = useCallback((requestError) => {
    if (requestError instanceof ApiError && requestError.status === 401) {
      clearAuthToken()
      navigate('/login', { replace: true })
      return
    }
    setError(requestError.message)
  }, [navigate])

  const loadItems = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const result = await apiRequest('/menu')
      setItems(sortItems(result))
    } catch (requestError) {
      showError(requestError)
    } finally {
      setLoading(false)
    }
  }, [showError])

  useEffect(() => {
    loadItems()
  }, [loadItems])

  function closeForm() {
    setFormOpen(false)
    setEditingItem(null)
  }

  function startCreate() {
    setError('')
    setNotice('')
    setEditingItem(null)
    setFormOpen(true)
  }

  function startEdit(item) {
    setError('')
    setNotice('')
    setEditingItem(item)
    setFormOpen(true)
  }

  function clearFilters() {
    setSearch('')
    setCategoryFilter('all')
    setAvailabilityFilter('all')
  }

  async function saveItem(values) {
    setSaving(true)
    setError('')
    setNotice('')
    try {
      if (editingItem) {
        const updatedItem = await apiRequest(`/menu/${editingItem._id}`, { method: 'PUT', body: values })
        setItems((current) => sortItems(current.map((item) => item._id === updatedItem._id ? updatedItem : item)))
        setNotice(t('menu.updated'))
      } else {
        const createdItem = await apiRequest('/menu', { method: 'POST', body: values })
        setItems((current) => sortItems([...current, createdItem]))
        setNotice(t('menu.created'))
      }
      closeForm()
    } catch (requestError) {
      showError(requestError)
    } finally {
      setSaving(false)
    }
  }

  async function deleteItem(item) {
    if (!window.confirm(`${t('menu.deleteConfirm')} "${item.name}"?`)) return

    setDeletingId(item._id)
    setError('')
    setNotice('')
    try {
      await apiRequest(`/menu/${item._id}`, { method: 'DELETE' })
      setItems((current) => current.filter((entry) => entry._id !== item._id))
      if (editingItem?._id === item._id) closeForm()
      setNotice(t('menu.deleted'))
    } catch (requestError) {
      showError(requestError)
    } finally {
      setDeletingId('')
    }
  }

  return (
    <>
      <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-4">
        <div>
          <h1 className="dash-h mb-1">{t('menu.title')}</h1>
          <p className="fine mb-0">{t('menu.subtitle')}</p>
        </div>
        <button className="btn btn-ink" type="button" onClick={startCreate} disabled={saving}>{t('menu.addItem')}</button>
      </div>

      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {notice && <div className="alert alert-success" role="status">{notice}</div>}
      {formOpen && (
        <MenuItemForm
          key={editingItem?._id || 'new-menu-item'}
          item={editingItem}
          submitting={saving}
          onCancel={closeForm}
          onSubmit={saveItem}
        />
      )}

      <div className="row g-3 mb-3">
        <div className="col-md-5">
          <label className="form-label" htmlFor="menu-search">{t('menu.search')}</label>
          <input
            className="form-control"
            id="menu-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t('menu.searchPlaceholder')}
          />
        </div>
        <div className="col-md-4">
          <label className="form-label" htmlFor="menu-category-filter">{t('menu.category')}</label>
          <select
            className="form-select"
            id="menu-category-filter"
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value)}
          >
            <option value="all">{t('menu.allCategories')}</option>
            {categories.map((category) => <option key={category} value={category}>{category}</option>)}
          </select>
        </div>
        <div className="col-md-3">
          <label className="form-label" htmlFor="menu-availability-filter">{t('menu.filterAvailability')}</label>
          <select
            className="form-select"
            id="menu-availability-filter"
            value={availabilityFilter}
            onChange={(event) => setAvailabilityFilter(event.target.value)}
          >
            <option value="all">{t('menu.allAvailability')}</option>
            <option value="available">{t('menu.available')}</option>
            <option value="unavailable">{t('menu.unavailable')}</option>
          </select>
        </div>
      </div>

      {loading && <p className="fine">{t('menu.loading')}</p>}
      {!loading && !error && items.length === 0 && <p className="fine">{t('menu.empty')}</p>}
      {!loading && !error && items.length > 0 && filteredItems.length === 0 && (
        <div className="d-flex align-items-center gap-3 mb-3">
          <p className="fine mb-0">{t('menu.noResults')}</p>
          <button className="btn btn-sm btn-outline-ink" type="button" onClick={clearFilters}>{t('menu.clearFilters')}</button>
        </div>
      )}
      <div className="row g-3">
        {filteredItems.map((item) => (
          <div className="col-md-6 col-xl-4" key={item._id}>
            <MenuItemCard
              item={item}
              disabled={saving}
              deleting={deletingId === item._id}
              onEdit={() => startEdit(item)}
              onDelete={() => deleteItem(item)}
            />
          </div>
        ))}
      </div>
    </>
  )
}
