export async function submitForm(endpoint, values) {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  })
  let data = {}
  try {
    data = await res.json()
  } catch {
    /* ignore */
  }
  if (!res.ok || !data.ok) {
    throw new Error(data.message || 'Sorry, something went wrong. Please call us or try again.')
  }
  return data
}
