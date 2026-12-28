import { useState } from 'react'
import useForm from '../../hooks/useForm'
import { submitForm } from '../../utils/submit'
import { isRequired, isValidEmail, isValidPhone } from '../../utils/validation'

const initialValues = { name: '', email: '', phone: '', message: '' }

function validate(values) {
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
  if (!isRequired(values.message)) errors.message = 'Please add a short message.'
  return errors
}

export default function ContactForm() {
  const { values, errors, submitted, submitting, submitError, handleChange, handleSubmit, reset } = useForm(
    initialValues,
    validate
  )

  const [hp, setHp] = useState('')

  async function onValid(v) {
    await submitForm('/api/contact', { ...v, website: hp })
  }

  if (submitted) {
    return (
      <div className="form-success">
        <div className="check">✓</div>
        <h3>Message sent</h3>
        <p>Thank you for reaching out — we'll get back to you shortly.</p>
        <button type="button" className="btn btn-mar" style={{ marginTop: 18 }} onClick={reset}>
          Send another message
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
      <div className="field-row">
        <div className="field">
          <label htmlFor="ct-name">Your name</label>
          <input
            id="ct-name"
            name="name"
            type="text"
            placeholder="First and last name"
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <span className="err">{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="ct-phone">Phone</label>
          <input
            id="ct-phone"
            name="phone"
            type="tel"
            placeholder="(000) 000-0000"
            value={values.phone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && <span className="err">{errors.phone}</span>}
        </div>
      </div>

      <div className="field">
        <label htmlFor="ct-email">Email</label>
        <input
          id="ct-email"
          name="email"
          type="email"
          placeholder="you@email.com"
          value={values.email}
          onChange={handleChange}
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email && <span className="err">{errors.email}</span>}
      </div>

      <div className="field">
        <label htmlFor="ct-message">Message</label>
        <textarea
          id="ct-message"
          name="message"
          placeholder="How can we help?"
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && <span className="err">{errors.message}</span>}
      </div>

      {submitError && (
        <p className="err" role="alert" style={{ display: 'block', marginBottom: 12 }}>
          {submitError}
        </p>
      )}
      <button className="btn btn-mar" style={{ width: '100%', justifyContent: 'center' }} type="submit" disabled={submitting}>
        {submitting ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  )
}
