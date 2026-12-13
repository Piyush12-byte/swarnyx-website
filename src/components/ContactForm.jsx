import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Loader2, Send } from 'lucide-react'
import { Field, Input, Select, Textarea, FormStatus } from './FormFields'
import { Button } from './ui'
import { services as servicesEn } from '../data/content'
import { useContent, useL } from '../lib/i18n'
import { site } from '../config/site'
import { submitForm, makeValidators, HONEYPOT } from '../lib/submitForm'

const empty = { name: '', company: '', email: '', phone: '', service: '', message: '' }

export default function ContactForm() {
  const [params] = useSearchParams()
  const L = useL()
  const v = makeValidators(L)
  const { services } = useContent()
  // Values stay in English (for the email); labels follow the visitor's language.
  const serviceOptions = useMemo(
    () => [
      ...servicesEn.filter((s) => s.enabled).map((s) => ({ value: s.title, label: services.find((x) => x.id === s.id)?.title || s.title })),
      { value: 'Payrolling of existing staff', label: L('Payrolling of existing staff', 'मौजूदा स्टाफ़ का पेरोल') },
      { value: 'Other / not sure yet', label: L('Other / not sure yet', 'अन्य / अभी तय नहीं') },
    ],
    [services, L],
  )
  const preset = servicesEn.find((s) => s.id === params.get('service'))?.title || ''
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
    message: [v.required, (x) => (String(x).trim().length < 15 ? L('Please add a little more detail (at least 15 characters).', 'कृपया थोड़ी और जानकारी लिखें (कम से कम 15 अक्षर)।') : '')],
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
      <FormStatus kind="success" title={L('Thank you. Your enquiry has been received.', 'धन्यवाद! आपकी enquiry हमें मिल गई है।')}>
        {L('Our team will review your requirement and contact you shortly.', 'हमारी टीम आपकी ज़रूरत देखकर जल्द ही आपसे संपर्क करेगी।')}{' '}
        <button type="button" className="font-semibold underline" onClick={() => setState({ status: 'idle' })}>{L('Send another enquiry', 'एक और enquiry भेजें')}</button>
      </FormStatus>
    )
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5">
      <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {isQuote && <p className="bg-accent-light px-4 py-3 text-[15px] text-navy-900">{L('You are requesting a quotation. Please include roles, headcount, location and start date in your message.', 'आप कोटेशन माँग रहे हैं। कृपया अपने संदेश में रोल, लोगों की संख्या, लोकेशन और शुरू होने की तारीख़ लिखें।')}</p>}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label={L('Full name', 'पूरा नाम')} required error={errors.name}>
          <Input id="name" autoComplete="name" value={values.name} onChange={onChange} onBlur={onBlur} error={errors.name} />
        </Field>
        <Field id="company" label={L('Company name', 'कंपनी का नाम')} required error={errors.company}>
          <Input id="company" autoComplete="organization" value={values.company} onChange={onChange} onBlur={onBlur} error={errors.company} />
        </Field>
        <Field id="email" label={L('Email address', 'ईमेल पता')} required error={errors.email}>
          <Input id="email" type="email" autoComplete="email" value={values.email} onChange={onChange} onBlur={onBlur} error={errors.email} />
        </Field>
        <Field id="phone" label={L('Phone number', 'फ़ोन नंबर')} required error={errors.phone}>
          <Input id="phone" type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={onChange} onBlur={onBlur} error={errors.phone} />
        </Field>
      </div>
      <Field id="service" label={L('Service required', 'कौन-सी सर्विस चाहिए')} required error={errors.service}>
        <Select id="service" placeholder={L('Select an option', 'चुनें')} options={serviceOptions} value={values.service} onChange={onChange} onBlur={onBlur} error={errors.service} />
      </Field>
      <Field id="message" label={L('Your requirement', 'आपकी ज़रूरत')} required error={errors.message} hint={L('Roles, number of associates, location and expected start date help us respond accurately.', 'रोल, लोगों की संख्या, लोकेशन और शुरू होने की तारीख़ बताने से हम सही जवाब दे पाएँगे।')}>
        <Textarea id="message" value={values.message} onChange={onChange} onBlur={onBlur} error={errors.message} hint="x" />
      </Field>

      {state.status === 'not-configured' && (
        <FormStatus kind="not-configured" title={L('Online submission is not connected yet', 'ऑनलाइन फ़ॉर्म अभी जुड़ा नहीं है')}>
          {L('Your details are valid, but this form has not been linked to an inbox. Please', 'आपकी जानकारी सही है, लेकिन ये फ़ॉर्म अभी किसी ईमेल से नहीं जुड़ा है। कृपया')}{' '}
          <a href={mailto} className="font-semibold underline">{L('send this enquiry by email', 'ये enquiry ईमेल से भेजें')}</a> {L('to', '–')} {site.contact.email}.
          <span className="mt-1 block text-[13px] opacity-80">Site owner: set <code>forms.contactEndpoint</code> in src/config/site.js.</span>
        </FormStatus>
      )}
      {state.status === 'error' && (
        <FormStatus kind="error" title={L('We could not send your enquiry', 'आपकी enquiry नहीं भेजी जा सकी')}>
          {L('We could not send your message right now.', 'अभी आपका संदेश नहीं भेजा जा सका।')} {L('You can also', 'आप चाहें तो')} <a href={mailto} className="font-semibold underline">{L('email us directly', 'सीधे हमें ईमेल करें')}</a>.
        </FormStatus>
      )}

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <Button type="submit" disabled={state.status === 'sending'}>
          {state.status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
          {state.status === 'sending' ? L('Sending…', 'भेजा जा रहा है…') : isQuote ? L('Request Quotation', 'कोटेशन माँगें') : L('Submit Enquiry', 'enquiry भेजें')}
        </Button>
        <p className="text-[13px] text-steel-500">{L('Fields marked', 'जिन पर')} <span className="text-red-600">*</span> {L('are required.', 'लगा है, वो भरना ज़रूरी है।')}</p>
      </div>
    </form>
  )
}
