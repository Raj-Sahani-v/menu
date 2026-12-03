import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthShell from '../components/auth/AuthShell.jsx'
import { apiRequest, saveAuthToken } from '../api.js'
import { useLang } from '../i18n.jsx'

export default function Login() {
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
      const result = await apiRequest('/auth/login', {
        method: 'POST',
        body: {
          identifier: form.get('identifier'),
          password: form.get('password'),
        },
      })
      saveAuthToken(result.token)
      navigate('/dashboard')
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthShell title={t('auth.loginTitle')} sub={t('auth.loginSub')}>
      <form className="d-grid gap-3" onSubmit={handleSubmit}>
        {error && <div className="alert alert-danger mb-0" role="alert">{error}</div>}
        <div>
          <label className="form-label" htmlFor="login-identifier">{t('auth.id')}</label>
          <input className="form-control" id="login-identifier" name="identifier" autoComplete="username" required />
        </div>
        <div>
          <label className="form-label" htmlFor="login-password">{t('auth.pass')}</label>
          <input className="form-control" id="login-password" name="password" type="password" autoComplete="current-password" required />
        </div>
        <button className="btn btn-ink" disabled={submitting}>
          {submitting ? t('auth.submitting') : t('auth.loginBtn')}
        </button>
        <div className="d-flex justify-content-between fine">
          <Link to="/register">{t('auth.newAcc')}</Link><a href="/forgot-password">{t('auth.forgot')}</a>
        </div>
      </form>
    </AuthShell>
  )
}
