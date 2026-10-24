import { useState } from 'react'
import Seo from '../components/Seo.jsx'
import Icon from '../components/Icon.jsx'
import PageHero from '../components/PageHero.jsx'
import { company, whatsappLink, instagramLink } from '../data/Site.js'

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || ''

const emptyForm = {
  name: '',
  business: '',
  email: '',
  phone: '',
  service: '',
  budget: '',
  timeline: '',
  description: '',
  honeypot: '',
}

const serviceOptions = [
  'Website Development',
  'Systems Development',
  'Hosting and Domains',
  'Social Media Marketing',
  'Maintenance and Support',
  'Multiple Services',
  'Other',
]

const budgetOptions = [
  'Not sure yet',
  'Under $300',
  '$300 – $800',
  '$800 – $2,000',
  '$2,000 – $5,000',
  '$5,000+',
]

const timelineOptions = [
  'As soon as possible',
  'Within 1 month',
  '1 – 3 months',
  '3 – 6 months',
  'Just exploring',
]

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your full name.'
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.service) errors.service = 'Please select a service.'
  if (!values.description.trim()) {
    errors.description = 'Please describe your project.'
  } else if (values.description.trim().length < 20) {
    errors.description = 'Please provide a little more detail (at least 20 characters).'
  }
  if (values.phone && !/^[+\d][\d\s()\-]{6,}$/.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.'
  }
  return errors
}

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [serverMessage, setServerMessage] = useState('')

  function update(field) {
    return (e) => {
      const value = e.target.value
      setForm((f) => ({ ...f, [field]: value }))
      if (errors[field]) {
        setErrors((prev) => {
          const next = { ...prev }
          delete next[field]
          return next
        })
      }
    }
  }

  function buildMailto(values) {
    const subject = `Project enquiry — ${values.service || 'General'}`
    const body = [
      `Name: ${values.name}`,
      `Business: ${values.business || '—'}`,
      `Email: ${values.email}`,
      `Phone / WhatsApp: ${values.phone || '—'}`,
      `Service required: ${values.service}`,
      `Estimated budget: ${values.budget || '—'}`,
      `Preferred timeline: ${values.timeline || '—'}`,
      '',
      'Project description:',
      values.description,
    ].join('\n')
    return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  async function handleSubmit(e) {
    e.preventDefault()
    console.log('[Contact] submit fired')
    console.log('[Contact] WEB3FORMS_KEY present:', !!WEB3FORMS_KEY)

    setServerMessage('')

    if (form.honeypot) {
      console.warn('[Contact] honeypot triggered — aborting silently')
      return
    }

    const nextErrors = validate(form)
    console.log('[Contact] validation errors:', nextErrors)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      const first = document.querySelector(
        '.field.has-error input, .field.has-error select, .field.has-error textarea'
      )
      if (first) first.focus()
      return
    }

    if (!WEB3FORMS_KEY) {
      console.warn('[Contact] WEB3FORMS_KEY is empty — showing fallback message')
      setStatus('error')
      setServerMessage(
        'The form is not fully configured yet. Please email us directly at ' +
          company.email +
          ' or message us on WhatsApp — both links are on this page.'
      )
      return
    }

    setStatus('loading')

    try {
      console.log('[Contact] sending to Web3Forms...')
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New project enquiry — ${form.service || 'General'}`,
          from_name: 'Lumen Works Website',
          name: form.name,
          business: form.business,
          email: form.email,
          phone: form.phone,
          service: form.service,
          budget: form.budget,
          timeline: form.timeline,
          message: form.description,
        }),
      })

      const data = await res.json()
      console.log('[Contact] Web3Forms response:', res.status, data)

      if (!res.ok || !data.success) {
        throw new Error(data.message || `HTTP ${res.status}`)
      }

      setStatus('success')
      setServerMessage(
        'Thank you — your enquiry has been received. We will get back to you shortly.'
      )
      setForm(emptyForm)
    } catch (err) {
      console.error('[Contact] submission failed:', err)
      setStatus('error')
      setServerMessage(
        'We could not send your message automatically. Please try again, or email us directly at ' +
          company.email +
          '.'
      )
    }
  }

  function handleEmailFallback() {
    window.location.href = buildMailto(form)
  }

  return (
    <>
      <Seo
        title="Contact & Request a Quote — Lumen Works"
        description="Tell us about your project and request a quote for website development, custom systems, hosting, or digital marketing."
      />

      <PageHero
        eyebrow="Contact"
        title="Let's Talk About Your Project"
        text="Tell us what you are trying to build or fix. We will respond with honest guidance and, where relevant, a written scope and quote."
      />

      <section className="section">
        <div className="container">
          <div className="split split--top">
            <div>
              <h2 className="h2" style={{ marginBottom: 16 }}>
                Request a Quote
              </h2>
              <p className="lead" style={{ marginBottom: 32 }}>
                The more detail you provide, the more useful our first response will be. Fields
                marked with an asterisk are required.
              </p>

              {status === 'success' && (
                <div className="alert alert--success" style={{ marginBottom: 24 }} role="status">
                  <Icon name="CheckCircle2" size={19} />
                  <span>{serverMessage}</span>
                </div>
              )}

              {status === 'error' && (
                <div className="alert alert--error" style={{ marginBottom: 24 }} role="alert">
                  <Icon name="AlertCircle" size={19} />
                  <span>{serverMessage}</span>
                </div>
              )}

              <form className="form" onSubmit={handleSubmit} noValidate>
                <div className="form__row">
                  <div className={`field ${errors.name ? 'has-error' : ''}`}>
                    <label htmlFor="name">
                      Full name <span className="req">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={update('name')}
                      placeholder="Your name"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && (
                      <span className="field__error" id="name-error">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="business">Business name</label>
                    <input
                      id="business"
                      name="business"
                      type="text"
                      autoComplete="organization"
                      value={form.business}
                      onChange={update('business')}
                      placeholder="Your business"
                    />
                  </div>
                </div>

                <div className="form__row">
                  <div className={`field ${errors.email ? 'has-error' : ''}`}>
                    <label htmlFor="email">
                      Email <span className="req">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={update('email')}
                      placeholder="you@business.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && (
                      <span className="field__error" id="email-error">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div className={`field ${errors.phone ? 'has-error' : ''}`}>
                    <label htmlFor="phone">Phone / WhatsApp</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={update('phone')}
                      placeholder="+263 ..."
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                    />
                    {errors.phone && (
                      <span className="field__error" id="phone-error">
                        {errors.phone}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form__row">
                  <div className={`field ${errors.service ? 'has-error' : ''}`}>
                    <label htmlFor="service">
                      Service required <span className="req">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={update('service')}
                      aria-invalid={!!errors.service}
                      aria-describedby={errors.service ? 'service-error' : undefined}
                    >
                      <option value="">Select a service</option>
                      {serviceOptions.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <span className="field__error" id="service-error">
                        {errors.service}
                      </span>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="budget">Estimated budget</label>
                    <select
                      id="budget"
                      name="budget"
                      value={form.budget}
                      onChange={update('budget')}
                    >
                      <option value="">Select a range</option>
                      {budgetOptions.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="timeline">Preferred timeline</label>
                  <select
                    id="timeline"
                    name="timeline"
                    value={form.timeline}
                    onChange={update('timeline')}
                  >
                    <option value="">Select a timeline</option>
                    {timelineOptions.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={`field ${errors.description ? 'has-error' : ''}`}>
                  <label htmlFor="description">
                    Project description <span className="req">*</span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    value={form.description}
                    onChange={update('description')}
                    placeholder="What are you trying to build or fix? Include any relevant details about your business, your current setup, and what success would look like."
                    aria-invalid={!!errors.description}
                    aria-describedby={errors.description ? 'description-error' : undefined}
                  />
                  {errors.description && (
                    <span className="field__error" id="description-error">
                      {errors.description}
                    </span>
                  )}
                </div>

                <div className="honeypot" aria-hidden="true">
                  <label htmlFor="company-website">Leave this field empty</label>
                  <input
                    id="company-website"
                    name="company-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.honeypot}
                    onChange={update('honeypot')}
                  />
                </div>

                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <button
                    type="submit"
                    className="btn btn--primary btn--lg"
                    disabled={status === 'loading'}
                  >
                    {status === 'loading' ? (
                      <>
                        <span className="spinner" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send Enquiry
                        <Icon name="ArrowRight" size={16} strokeWidth={2.2} />
                      </>
                    )}
                  </button>

                  {!WEB3FORMS_KEY && (
                    <button
                      type="button"
                      className="btn btn--outline btn--lg"
                      onClick={handleEmailFallback}
                    >
                      Send via Email Client
                    </button>
                  )}
                </div>
              </form>
            </div>

            <aside style={{ display: 'grid', gap: 20 }}>
              <div className="card">
                <div className="card__icon">
                  <Icon name="MessageCircle" size={21} />
                </div>
                <h3 className="card__title">Prefer WhatsApp?</h3>
                <p className="card__text" style={{ marginBottom: 18 }}>
                  Send us a message directly and we will reply as soon as we are able.
                </p>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--block"
                >
                  Chat on WhatsApp
                </a>
              </div>

              <div className="card">
                <div className="card__icon">
                  <Icon name="Mail" size={21} />
                </div>
                <h3 className="card__title">Email Us</h3>
                <p className="card__text" style={{ marginBottom: 18 }}>
                  Prefer email? Send your requirements and we will respond in writing.
                </p>
                <a href={`mailto:${company.email}`} className="btn btn--outline btn--block">
                  {company.email}
                </a>
              </div>

              <div className="card">
                <div className="card__icon">
                  <Icon name="Instagram" size={21} />
                </div>
                <h3 className="card__title">Follow Us</h3>
                <p className="card__text" style={{ marginBottom: 18 }}>
                  See recent work and updates on Instagram.
                </p>
                <a
                  href={instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline btn--block"
                >
                  @{company.instagram}
                </a>
              </div>

              <div className="card">
                <div className="card__icon">
                  <Icon name="Timer" size={21} />
                </div>
                <h3 className="card__title">What Happens Next</h3>
                <ul className="card__list" style={{ marginBottom: 0 }}>
                  <li>We review your enquiry and reply</li>
                  <li>A short discovery conversation is arranged</li>
                  <li>You receive a written scope, timeline, and quote</li>
                  <li>Work begins only once you approve</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}