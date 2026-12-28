import { useState } from 'react'

export default function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) {
      setErrors((err) => {
        const next = { ...err }
        delete next[name]
        return next
      })
    }
  }

  async function handleSubmit(e, onValid) {
    e.preventDefault()
    const validationErrors = validate(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setSubmitting(true)
    setSubmitError('')
    try {
      await onValid(values)
      setSubmitted(true)
    } catch (err) {
      setSubmitError(err?.message || 'Sorry, something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  function reset() {
    setValues(initialValues)
    setErrors({})
    setSubmitted(false)
    setSubmitError('')
  }

  return { values, errors, submitted, submitting, submitError, handleChange, handleSubmit, reset }
}
