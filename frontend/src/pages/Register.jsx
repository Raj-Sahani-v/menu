import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthShell from '../components/auth/AuthShell.jsx'
import { apiRequest, saveAuthToken } from '../api.js'
import { useLang } from '../i18n.jsx'

export default function Register() {
  const navigate = useNavigate()
  const { t } = useLang()
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    const form = new FormData(event.currentTarget)

    try {
      const result = await apiRequest('/auth/register', {
        method: 'POST',
        body: {
          restaurantName: form.get('restaurantName'),
          ownerName: form.get('ownerName'),
          phone: form.get('phone'),
          email: form.get('email'),
          city: form.get('city'),
          password: form.get('password'),
        },
      })
      saveAuthToken(result.token)
      navigate('/login', { state: { message: t('auth.regSuccess') } })
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthShell title={t('auth.regTitle')} sub={t('auth.regSub')}>
      <form className="row g-3" onSubmit={handleSubmit}>
        {error && <div className="col-12"><div className="alert alert-danger mb-0" role="alert">{error}</div></div>}
        <div className="col-12">
          <label className="form-label" htmlFor="register-restaurant">{t('contact.rname')}</label>
          <input className="form-control" id="register-restaurant" name="restaurantName" autoComplete="organization" required />
        </div>
        <div className="col-sm-6">
          <label className="form-label" htmlFor="register-owner">{t('contact.oname')}</label>
          <input className="form-control" id="register-owner" name="ownerName" autoComplete="name" required />
        </div>
        <div className="col-sm-6">
          <label className="form-label" htmlFor="register-phone">{t('contact.phone')}</label>
          <input className="form-control" id="register-phone" name="phone" type="tel" pattern="[0-9]{10}" autoComplete="tel" required />
        </div>
        <div className="col-sm-6">
          <label className="form-label" htmlFor="register-email">{t('auth.email')}</label>
          <input className="form-control" id="register-email" name="email" type="email" autoComplete="email" />
        </div>
        <div className="col-sm-6">
          <label className="form-label" htmlFor="register-city">{t('auth.city')}</label>
          <input className="form-control" id="register-city" name="city" autoComplete="address-level2" defaultValue="Lucknow" />
        </div>
        <div className="col-12">
          <label className="form-label" htmlFor="register-password">{t('auth.pass')}</label>
          <input className="form-control" id="register-password" name="password" type="password" minLength={8} autoComplete="new-password" required />
        </div>
        <div className="col-12 d-grid">
          <button className="btn btn-ink" disabled={submitting}>
            {submitting ? t('auth.submitting') : t('auth.createBtn')}
          </button>
        </div>
        <div className="col-12 fine">{t('auth.have')} <Link to="/login">{t('nav.login')}</Link></div>
      </form>
    </AuthShell>
  )
}
