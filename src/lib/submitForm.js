import { isSet } from '../config/site'

/**
 * Sends a FormData payload to the configured endpoint.
 * Returns { ok: true } | { ok: false, reason: 'not-configured' | 'error', message }
 */
export async function submitForm(endpoint, formData) {
  if (!isSet(endpoint)) return { ok: false, reason: 'not-configured' }
  if (endpoint.includes('formsubmit.co')) {
    formData.append('_template', 'table') // neat table layout in the email
    formData.append('_captcha', 'false') // no extra captcha page; the hidden _honey field catches bots
  }
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      body: formData,
      headers: { Accept: 'application/json' },
    })
    let data = null
    try { data = await res.json() } catch { /* some services reply with no JSON */ }
    if (!res.ok || (data && (data.success === false || data.success === 'false'))) {
      return { ok: false, reason: 'error', message: 'We could not send your message right now.' }
    }
    return { ok: true }
  } catch (e) {
    return { ok: false, reason: 'error', message: 'Network error. Please check your connection and try again.' }
  }
}

/** Hidden spam trap: real visitors never see or fill it. */
export const HONEYPOT = '_honey'

export const validators = {
  required: (v) => (v && String(v).trim() ? '' : 'This field is required.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim()) ? '' : 'Please enter a valid email address.'),
  // Indian mobile: optional +91 / 0 prefix, then 10 digits starting 6-9
  mobile: (v) =>
    /^(?:\+?91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}$/.test(String(v).trim()) ? '' : 'Please enter a valid 10-digit mobile number.',
  phone: (v) => (/^[+\d][\d\s-]{7,15}$/.test(String(v).trim()) ? '' : 'Please enter a valid phone number.'),
}
