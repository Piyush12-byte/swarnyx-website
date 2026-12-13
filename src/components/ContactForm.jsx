import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Loader2, Send } from 'lucide-react'
import { Field, Input, Select, Textarea, FormStatus } from './FormFields'
import { Button } from './ui'
import { services } from '../data/content'
import { site } from '../config/site'
import { submitForm, validators as v, HONEYPOT } from '../lib/submitForm'

const empty = { name: '', company: '', email: '', phone: '', service: '', message: '' }

export default function ContactForm() {
  const [params] = useSearchParams()
  const serviceOptions = useMemo(() => [...services.filter((s) => s.enabled).map((s) => s.title), 'Payrolling of existing staff', 'Other / not sure yet'], [])
  const preset = serviceOptions.find((o) => services.find((s) => s.id === params.get('service'))?.title === o) || ''
  const isQuote = params.get('type') === 'quote'

  const [values, setValues] = useState({ ...empty, service: preset })
  const [errors, setErrors] = useState({})
  const [state, setState] = useState({ status: 'idle' })

  const rules = {
    name: [v.required],
    company: [v.required],
    email: [v.required, v.email],
    phone: [v.required, v.phone],
    service: [v.required],
    message: [v.required, (x) => (String(x).trim().length < 15 ? 'Please add a little more detail (at least 15 characters).' : '')],
  }
  const check = (k, val) => rules[k]?.map((fn) => fn(val)).find(Boolean) || ''

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((s) => ({ ...s, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: check(name, value) }))
  }
  const onBlur = (e) => setErrors((er) => ({ ...er, [e.target.name]: check(e.target.name, e.target.value) }))

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const next = Object.fromEntries(Object.keys(rules).map((k) => [k, check(k, values[k])]))
    setErrors(next)
    const firstBad = Object.keys(next).find((k) => next[k])
    if (firstBad) return document.getElementById(firstBad)?.focus()

    setState({ status: 'sending' })
    const fd = new FormData()
    fd.append('Enquiry type', isQuote ? 'Quote request' : 'General enquiry')
    fd.append('Name', values.name)
    fd.append('Company', values.company)
    fd.append('email', values.email) // replies go straight to the visitor
    fd.append('Phone', values.phone)
    fd.append('Service required', values.service)
    fd.append('Message', values.message)
    fd.append(HONEYPOT, form.elements[HONEYPOT]?.value || '')
    fd.append('_subject', `Website ${isQuote ? 'quote request' : 'enquiry'}: ${values.company}`)
    const res = await submitForm(site.forms.contactEndpoint, fd)
    if (res.ok) {
      setState({ status: 'success' })
      setValues(empty)
    } else setState({ status: res.reason, message: res.message })
  }

  const mailto = `mailto:${site.contact.email}?subject=${encodeURIComponent(`${isQuote ? 'Quote request' : 'Enquiry'} – ${values.company || values.name}`)}&body=${encodeURIComponent(
    `Name: ${values.name}\nCompany: ${values.company}\nEmail: ${values.email}\nPhone: ${values.phone}\nService required: ${values.service}\n\n${values.message}`,
  )}`

  if (state.status === 'success') {
    return (
      <FormStatus kind="success" title="Thank you. Your enquiry has been received.">
        Our team will review your requirement and contact you shortly.{' '}
        <button type="button" className="font-semibold underline" onClick={() => setState({ status: 'idle' })}>Send another enquiry</button>
      </FormStatus>
    )
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5">
      <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {isQuote && <p className="bg-accent-light px-4 py-3 text-[15px] text-navy-900">You are requesting a quotation. Please include roles, headcount, location and start date in your message.</p>}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" required error={errors.name}>
          <Input id="name" autoComplete="name" value={values.name} onChange={onChange} onBlur={onBlur} error={errors.name} />
        </Field>
        <Field id="company" label="Company name" required error={errors.company}>
          <Input id="company" autoComplete="organization" value={values.company} onChange={onChange} onBlur={onBlur} error={errors.company} />
        </Field>
        <Field id="email" label="Email address" required error={errors.email}>
          <Input id="email" type="email" autoComplete="email" value={values.email} onChange={onChange} onBlur={onBlur} error={errors.email} />
        </Field>
        <Field id="phone" label="Phone number" required error={errors.phone}>
          <Input id="phone" type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={onChange} onBlur={onBlur} error={errors.phone} />
        </Field>
      </div>
      <Field id="service" label="Service required" required error={errors.service}>
        <Select id="service" options={serviceOptions} value={values.service} onChange={onChange} onBlur={onBlur} error={errors.service} />
      </Field>
      <Field id="message" label="Your requirement" required error={errors.message} hint="Roles, number of associates, location and expected start date help us respond accurately.">
        <Textarea id="message" value={values.message} onChange={onChange} onBlur={onBlur} error={errors.message} hint="x" />
      </Field>

      {state.status === 'not-configured' && (
        <FormStatus kind="not-configured" title="Online submission is not connected yet">
          Your details are valid, but this form has not been linked to an inbox. Please{' '}
          <a href={mailto} className="font-semibold underline">send this enquiry by email</a> to {site.contact.email}.
          <span className="mt-1 block text-[13px] opacity-80">Site owner: set <code>forms.contactEndpoint</code> in src/config/site.js.</span>
        </FormStatus>
      )}
      {state.status === 'error' && (
        <FormStatus kind="error" title="We could not send your enquiry">
          {state.message} You can also <a href={mailto} className="font-semibold underline">email us directly</a>.
        </FormStatus>
      )}

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <Button type="submit" disabled={state.status === 'sending'}>
          {state.status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
          {state.status === 'sending' ? 'Sending…' : isQuote ? 'Request Quotation' : 'Submit Enquiry'}
        </Button>
        <p className="text-[13px] text-steel-500">Fields marked <span className="text-red-600">*</span> are required.</p>
      </div>
    </form>
  )
}
