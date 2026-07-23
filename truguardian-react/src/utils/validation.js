const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Accepts optional leading +, country code, and 7-15 digits with common
// separators (spaces, dashes, dots, parentheses).
const PHONE_RE = /^\+?[0-9](?:[\s.-]?\(?[0-9]{1,4}\)?){1,5}$/

export function isRequired(value) {
  return typeof value === 'string' ? value.trim().length > 0 : Boolean(value)
}

export function isValidEmail(value) {
  return EMAIL_RE.test(value.trim())
}

export function isValidPhone(value) {
  const trimmed = value.trim()
  const digitCount = trimmed.replace(/\D/g, '').length
  if (digitCount < 7 || digitCount > 15) return false
  return PHONE_RE.test(trimmed)
}

export function isTodayOrFuture(dateString) {
  if (!dateString) return false
  const selected = new Date(`${dateString}T00:00:00`)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return selected.getTime() >= today.getTime()
}

export function todayISO() {
  const d = new Date()
  const offset = d.getTimezoneOffset()
  const local = new Date(d.getTime() - offset * 60000)
  return local.toISOString().slice(0, 10)
}
