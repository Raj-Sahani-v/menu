import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ApiError, apiRequest, clearAuthToken } from '../../api.js'
import { useLang } from '../../i18n.jsx'

export default function RestaurantSettings() {
  const { t } = useLang()
  const navigate = useNavigate()
  const [upiId, setUpiId] = useState('')
  const [needsPin, setNeedsPin] = useState(true)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  const handleError = useCallback((requestError) => {
    if (requestError instanceof ApiError && requestError.status === 401) {
      clearAuthToken()
      navigate('/login', { replace: true })
      return
    }
    setError(requestError.message)
  }, [navigate])

  useEffect(() => {
    let active = true

    async function loadSettings() {
      try {
        const restaurant = await apiRequest('/restaurant')
        if (active) {
          setUpiId(restaurant.upiId || '')
          setNeedsPin(restaurant.security !== 'relaxed')
        }
      } catch (requestError) {
        if (active) handleError(requestError)
      } finally {
        if (active) setLoading(false)
      }
    }

    loadSettings()
    return () => { active = false }
  }, [handleError])

  async function saveSettings(event) {
    event.preventDefault()
    setSaving(true)
    setError('')
    setSaved(false)
    try {
      const result = await apiRequest('/restaurant', {
        method: 'PUT',
        body: { upiId: upiId.trim(), security: needsPin ? 'balanced' : 'relaxed' },
      })
      setUpiId(result.upiId || '')
      setNeedsPin(result.security !== 'relaxed')
      setSaved(true)
    } catch (requestError) {
      handleError(requestError)
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <h1 className="dash-h">{t('settings.title')}</h1>
      <p className="fine">{t('settings.subtitle')}</p>
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {saved && <div className="alert alert-success" role="status">{t('settings.saved')}</div>}
      {loading ? (
        <p className="fine">{t('settings.loading')}</p>
      ) : (
        <form className="card border-0 shadow-sm" onSubmit={saveSettings}>
          <div className="card-body">
            <label className="form-label" htmlFor="restaurant-upi">{t('settings.upiId')}</label>
            <input
              className="form-control mb-2"
              id="restaurant-upi"
              value={upiId}
              onChange={(event) => setUpiId(event.target.value)}
              disabled={saving}
              maxLength={60}
              autoComplete="off"
            />
            <p className="fine">{t('settings.upiHelp')}</p>
            <div className="form-check form-switch mb-3">
              <input
                className="form-check-input"
                id="restaurant-needs-pin"
                type="checkbox"
                role="switch"
                checked={needsPin}
                onChange={(event) => setNeedsPin(event.target.checked)}
                disabled={saving}
              />
              <label className="form-check-label" htmlFor="restaurant-needs-pin">{t('settings.requirePin')}</label>
            </div>
            <p className="fine">{t('settings.pinHelp')}</p>
            <button className="btn btn-ink" type="submit" disabled={saving}>
              {saving ? t('settings.saving') : t('settings.save')}
            </button>
          </div>
        </form>
      )}
    </>
  )
}
