import { useState } from 'react'
import { apiRequest } from '../../api.js'
import { useLang } from '../../i18n.jsx'

export default function LeadFormSection() {
  const { t } = useLang()
  const [submission, setSubmission] = useState({ status: 'idle', message: '' })

  async function submitLead(event) {
    event.preventDefault()
    setSubmission({ status: 'submitting', message: '' })
    const formElement = event.currentTarget
    const form = new FormData(formElement)

    try {
      await apiRequest('/leads', {
        method: 'POST',
        body: {
          restaurantName: form.get('restaurantName'),
          ownerName: form.get('ownerName'),
          phone: form.get('phone'),
          area: form.get('area'),
        },
      })
      formElement.reset()
      setSubmission({ status: 'success', message: t('contact.done') })
    } catch (error) {
      setSubmission({ status: 'error', message: error.message })
    }
  }

  return (
    <section id="sampark" className="block alt">
      <div className="container">
        <div className="row g-5">
          <div className="col-md-5"><h2>{t('contact.title')}</h2><p>{t('contact.text')}</p></div>
          <div className="col-md-7">
            <form className="row g-3" onSubmit={submitLead}>
              {submission.message && (
                <div className="col-12">
                  <div
                    className={`alert ${submission.status === 'error' ? 'alert-danger' : 'alert-success'} mb-0`}
                    role={submission.status === 'error' ? 'alert' : 'status'}
                  >
                    {submission.message}
                  </div>
                </div>
              )}
              <div className="col-sm-6">
                <label className="form-label" htmlFor="lead-restaurant">{t('contact.rname')}</label>
                <input className="form-control" id="lead-restaurant" name="restaurantName" required />
              </div>
              <div className="col-sm-6">
                <label className="form-label" htmlFor="lead-owner">{t('contact.oname')}</label>
                <input className="form-control" id="lead-owner" name="ownerName" required />
              </div>
              <div className="col-sm-6">
                <label className="form-label" htmlFor="lead-phone">{t('contact.phone')}</label>
                <input className="form-control" id="lead-phone" name="phone" type="tel" pattern="[0-9]{10}" required />
              </div>
              <div className="col-sm-6">
                <label className="form-label" htmlFor="lead-area">{t('contact.area')}</label>
                <input className="form-control" id="lead-area" name="area" placeholder={t('contact.areaPh')} />
              </div>
              <div className="col-12">
                <button className="btn btn-ink" disabled={submission.status === 'submitting'}>
                  {submission.status === 'submitting' ? t('contact.sending') : t('contact.send')}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
