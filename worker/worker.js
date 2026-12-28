const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const clean = (s, n = 200) => String(s ?? '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, n)
const cleanText = (s, n = 4000) => String(s ?? '').replace(/\r/g, '').trim().slice(0, n)
const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)
const isPhone = (s) => { const d = String(s).replace(/\D/g, ''); return d.length >= 7 && d.length <= 15 }
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })

function table(rows) {
  return `<table cellpadding="8" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="border-bottom:1px solid #eee;color:#666;vertical-align:top"><b>${esc(k)}</b></td><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join('')}</table>`
}

async function brevo(env, path, payload) {
  const r = await fetch(`https://api.brevo.com/v3${path}`, {
    method: 'POST',
    headers: { 'api-key': env.BREVO_API_KEY, 'Content-Type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!r.ok) throw new Error(`Brevo ${r.status}: ${(await r.text()).slice(0, 300)}`)
  return r
}

async function handleForm(kind, request, env) {
  if (request.method !== 'POST') return json({ ok: false, message: 'Method not allowed' }, 405)
  let body
  try { body = await request.json() } catch { return json({ ok: false, message: 'Invalid request.' }, 400) }
  if (body.website) return json({ ok: true })

  const d = {
    name: clean(body.name, 120), email: clean(body.email, 160), phone: clean(body.phone, 40),
    service: clean(body.service, 120), date: clean(body.date, 20), time: clean(body.time, 20),
    message: cleanText(body.message),
  }
  const errors = {}
  if (!d.name) errors.name = 'Please enter your name.'
  if (!isEmail(d.email)) errors.email = 'Please enter a valid email.'
  if (!isPhone(d.phone)) errors.phone = 'Please enter a valid phone number.'
  if (kind === 'contact' && !d.message) errors.message = 'Please add a short message.'
  if (kind === 'consultation' && !d.service) errors.service = 'Please select a service.'
  if (Object.keys(errors).length) return json({ ok: false, message: 'Please check the form and try again.', errors }, 422)

  if (!env.BREVO_API_KEY || !env.NOTIFY_EMAIL || !env.BREVO_SENDER_EMAIL) {
    return json({ ok: false, message: 'Our form is temporarily unavailable. Please call us at 281-409-4078.' }, 503)
  }
  const senderName = env.BREVO_SENDER_NAME || 'TruGuardian Home Care'
  const label = kind === 'contact' ? 'contact message' : 'consultation request'
  const rows = [['Name', d.name], ['Email', d.email], ['Phone', d.phone]]
  if (kind === 'consultation') rows.push(['Care needed', d.service], ['Preferred date', d.date], ['Preferred time', d.time])
  rows.push(['Message', d.message])

  try {
    await brevo(env, '/smtp/email', {
      sender: { email: env.BREVO_SENDER_EMAIL, name: `${senderName} Website` },
      to: env.NOTIFY_EMAIL.split(',').map((e) => ({ email: e.trim() })),
      replyTo: { email: d.email, name: d.name },
      subject: `New ${label} from ${d.name}`,
      htmlContent: `<div style="font-family:Arial,sans-serif"><h2 style="color:#7a1f2b">New ${esc(label)}</h2>${table(rows)}<p style="color:#888;font-size:12px">Sent from the truguardianhomecare.com website. Reply to this email to respond to ${esc(d.name)} directly.</p></div>`,
    })
  } catch (e) {
    console.error('notify failed', e.message)
    return json({ ok: false, message: 'Sorry, we could not send your message. Please call us at 281-409-4078.' }, 502)
  }
  try {
    await brevo(env, '/smtp/email', {
      sender: { email: env.BREVO_SENDER_EMAIL, name: senderName },
      to: [{ email: d.email, name: d.name }],
      subject: kind === 'contact' ? 'We received your message' : 'We received your consultation request',
      htmlContent: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6"><p>Hi ${esc(d.name.split(' ')[0])},</p><p>Thank you for reaching out to TruGuardian Home Care Services. A member of our team will be in touch shortly.</p><p>If you need us sooner, call <a href="tel:+12814094078">281-409-4078</a>.</p><p>Warm regards,<br>TruGuardian Home Care Services Inc.<br>Pearland, TX</p></div>`,
    })
  } catch (e) { console.error('confirmation failed', e.message) }
  return json({ ok: true })
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.hostname === 'truguardianhomecare.com') {
      url.hostname = 'www.truguardianhomecare.com'
      return Response.redirect(url.toString(), 301)
    }
    if (url.pathname === '/api/contact') return handleForm('contact', request, env)
    if (url.pathname === '/api/consultation') return handleForm('consultation', request, env)
    if (url.pathname.startsWith('/api/')) return json({ ok: false, message: 'Not found' }, 404)
    return env.ASSETS.fetch(request)
  },
}
