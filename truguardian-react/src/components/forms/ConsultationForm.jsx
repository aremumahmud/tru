import { useState } from 'react'
import useForm from '../../hooks/useForm'
import { submitForm } from '../../utils/submit'
import { isRequired, isValidEmail, isValidPhone, isTodayOrFuture, todayISO } from '../../utils/validation'
import { services } from '../../data/services'

const initialValues = {
  name: '',
  email: '',
  phone: '',
  service: '',
  date: '',
  time: '',
  message: '',
}

function validate(values, { full }) {
  const errors = {}
  if (!isRequired(values.name)) errors.name = 'Please enter your name.'
  if (!isRequired(values.phone)) {
    errors.phone = 'Please enter a phone number.'
  } else if (!isValidPhone(values.phone)) {
    errors.phone = 'Enter a valid phone number (7–15 digits, country code optional).'
  }
  if (!isRequired(values.email)) {
    errors.email = 'Please enter your email.'
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!isRequired(values.service)) errors.service = 'Please select a service.'

  if (full) {
    if (values.date && !isTodayOrFuture(values.date)) {
      errors.date = 'Please choose today or a future date.'
    }
  }

  return errors
}

export default function ConsultationForm({ compact = false }) {
  const full = !compact
  const { values, errors, submitted, submitting, submitError, handleChange, handleSubmit, reset } = useForm(
    initialValues,
    (v) => validate(v, { full })
  )

  const [hp, setHp] = useState('')

  async function onValid(v) {
    await submitForm('/api/consultation', { ...v, website: hp })
  }

  if (submitted) {
    return (
      <div className="form-success">
        <div className="check">✓</div>
        <h3>Request received</h3>
        <p>Thank you — a member of our team will be in touch soon.</p>
        <button type="button" className="btn btn-mar" style={{ marginTop: 18 }} onClick={reset}>
          Send another request
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={(e) => handleSubmit(e, onValid)} noValidate style={{ position: 'relative' }}>
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
        </label>
      </div>
      <div className="field">
        <label htmlFor="cf-name">Your name</label>
        <input
          id="cf-name"
          name="name"
          type="text"
          placeholder="First and last name"
          value={values.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'cf-name-err' : undefined}
        />
        {errors.name && (
          <span className="err" id="cf-name-err">
            {errors.name}
          </span>
        )}
      </div>

      <div className="field">
        <label htmlFor="cf-phone">Phone</label>
        <input
          id="cf-phone"
          name="phone"
          type="tel"
          placeholder="(000) 000-0000"
          value={values.phone}
          onChange={handleChange}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? 'cf-phone-err' : undefined}
        />
        {errors.phone && (
          <span className="err" id="cf-phone-err">
            {errors.phone}
          </span>
        )}
      </div>

      <div className="field">
        <label htmlFor="cf-email">Email</label>
        <input
          id="cf-email"
          name="email"
          type="email"
          placeholder="you@email.com"
          value={values.email}
          onChange={handleChange}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'cf-email-err' : undefined}
        />
        {errors.email && (
          <span className="err" id="cf-email-err">
            {errors.email}
          </span>
        )}
      </div>

      <div className="field">
        <label htmlFor="cf-service">Care needed</label>
        <select
          id="cf-service"
          name="service"
          value={values.service}
          onChange={handleChange}
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? 'cf-service-err' : undefined}
        >
          <option value="">Select a service…</option>
          {services.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Not sure yet">Not sure yet</option>
        </select>
        {errors.service && (
          <span className="err" id="cf-service-err">
            {errors.service}
          </span>
        )}
      </div>

      {full && (
        <>
          <div className="field-row">
            <div className="field">
              <label htmlFor="cf-date">Preferred date</label>
              <input
                id="cf-date"
                name="date"
                type="date"
                min={todayISO()}
                value={values.date}
                onChange={handleChange}
                aria-invalid={Boolean(errors.date)}
                aria-describedby={errors.date ? 'cf-date-err' : undefined}
              />
              {errors.date && (
                <span className="err" id="cf-date-err">
                  {errors.date}
                </span>
              )}
            </div>
            <div className="field">
              <label htmlFor="cf-time">Preferred time</label>
              <input id="cf-time" name="time" type="time" value={values.time} onChange={handleChange} />
            </div>
          </div>

          <div className="field">
            <label htmlFor="cf-message">Message</label>
            <textarea
              id="cf-message"
              name="message"
              placeholder="Tell us a little about your loved one's needs…"
              value={values.message}
              onChange={handleChange}
            />
          </div>
        </>
      )}

      {submitError && (
        <p className="err" role="alert" style={{ display: 'block', marginBottom: 12 }}>
          {submitError}
        </p>
      )}
      <button
        className="btn btn-mar"
        style={{ width: '100%', justifyContent: 'center' }}
        type="submit"
        disabled={submitting}
      >
        {submitting ? 'Sending…' : 'Send Request'}
      </button>
      <p style={{ fontSize: 11, color: 'inherit', opacity: 0.65, textAlign: 'center', marginTop: 12 }}>
        We'll never share your information. No obligation, ever.
      </p>
    </form>
  )
}
