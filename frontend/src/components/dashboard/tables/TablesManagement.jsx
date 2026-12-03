import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ApiError, apiRequest, clearAuthToken } from '../../../api.js'
import { useLang } from '../../../i18n.jsx'
import TableCard from './TableCard.jsx'

export default function TablesManagement() {
  const { t } = useLang()
  const navigate = useNavigate()
  const [tables, setTables] = useState([])
  const [count, setCount] = useState('1')
  const [qr, setQr] = useState(null)
  const [loading, setLoading] = useState(true)
  const [creating, setCreating] = useState(false)
  const [loadingQrId, setLoadingQrId] = useState('')
  const [error, setError] = useState('')
  const [createdCount, setCreatedCount] = useState(0)

  const showError = useCallback((requestError) => {
    if (requestError instanceof ApiError && requestError.status === 401) {
      clearAuthToken()
      navigate('/login', { replace: true })
      return
    }
    setError(requestError.message)
  }, [navigate])

  const loadTables = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const result = await apiRequest('/tables')
      setTables(result.sort((a, b) => a.number - b.number))
    } catch (requestError) {
      showError(requestError)
    } finally {
      setLoading(false)
    }
  }, [showError])

  useEffect(() => {
    loadTables()
  }, [loadTables])

  async function createTables(event) {
    event.preventDefault()
    setCreating(true)
    setError('')
    setCreatedCount(0)
    try {
      const created = await apiRequest('/tables', {
        method: 'POST',
        body: { count: Number(count) },
      })
      setTables((current) => [...current, ...created].sort((a, b) => a.number - b.number))
      setCreatedCount(created.length)
      setCount('1')
    } catch (requestError) {
      showError(requestError)
    } finally {
      setCreating(false)
    }
  }

  async function toggleQr(table) {
    setError('')
    if (qr?.tableId === table._id) {
      setQr(null)
      return
    }

    setLoadingQrId(table._id)
    try {
      const result = await apiRequest(`/tables/${table._id}/qr?format=json`)
      setQr({ tableId: table._id, ...result })
    } catch (requestError) {
      showError(requestError)
    } finally {
      setLoadingQrId('')
    }
  }

  return (
    <>
      <h1 className="dash-h">{t('tables.title')}</h1>
      <p className="fine">{t('tables.subtitle')}</p>

      <form className="row g-3 align-items-end mb-4" onSubmit={createTables}>
        <div className="col-sm-4 col-md-3">
          <label className="form-label" htmlFor="table-count">{t('tables.count')}</label>
          <input
            className="form-control"
            id="table-count"
            type="number"
            min="1"
            max="50"
            step="1"
            value={count}
            onChange={(event) => setCount(event.target.value)}
            required
          />
        </div>
        <div className="col-sm-auto">
          <button className="btn btn-ink" type="submit" disabled={creating}>
            {creating ? t('tables.creating') : t('tables.create')}
          </button>
        </div>
      </form>

      {createdCount > 0 && <div className="alert alert-success" role="status">{createdCount} {t('tables.created')}</div>}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {loading && <p className="fine">{t('tables.loading')}</p>}
      {!loading && !error && tables.length === 0 && <p className="fine">{t('tables.empty')}</p>}

      <div className="row g-3">
        {tables.map((table) => (
          <div className="col-sm-6 col-xl-4" key={table._id}>
            <TableCard
              table={table}
              qr={qr?.tableId === table._id ? qr : null}
              loadingQr={loadingQrId === table._id}
              disabled={Boolean(loadingQrId)}
              onToggleQr={() => toggleQr(table)}
            />
          </div>
        ))}
      </div>
    </>
  )
}
