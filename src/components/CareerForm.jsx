import { useRef, useState } from 'react'
import { Loader2, Upload, FileText, X } from 'lucide-react'
import { Field, Input, Select, FormStatus } from './FormFields'
import { Button } from './ui'
import { jobRoleOptions, experienceOptions } from '../data/content'
import { site } from '../config/site'
import { submitForm, validators as v, HONEYPOT } from '../lib/submitForm'

const empty = { fullName: '', mobile: '', email: '', role: '', location: '', experience: '' }
const ACCEPT = ['.pdf', '.doc', '.docx']

export default function CareerForm() {
  const [values, setValues] = useState(empty)
  const [file, setFile] = useState(null)
  const [drag, setDrag] = useState(false)
  const [errors, setErrors] = useState({})
  const [state, setState] = useState({ status: 'idle' })
  const fileRef = useRef(null)
  const maxMB = site.forms.maxResumeMB
  const careersEmail = site.contact.careersEmail || site.contact.email

  const rules = {
    fullName: [v.required],
    mobile: [v.required, v.mobile],
    email: [(x) => (String(x).trim() ? v.email(x) : '')], // optional — many applicants apply by phone
    role: [v.required],
    location: [v.required],
    experience: [v.required],
  }
  const check = (k, val) => rules[k]?.map((fn) => fn(val)).find(Boolean) || ''
  const checkFile = (f) => {
    if (!f) return 'Please attach your resume.'
    const ext = '.' + f.name.split('.').pop().toLowerCase()
    if (!ACCEPT.includes(ext)) return 'Please upload a PDF or Word document (.pdf, .doc, .docx).'
    if (f.size > maxMB * 1024 * 1024) return `File is too large. Maximum size is ${maxMB} MB.`
    return ''
  }

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((s) => ({ ...s, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: check(name, value) }))
  }
  const onBlur = (e) => setErrors((er) => ({ ...er, [e.target.name]: check(e.target.name, e.target.value) }))
  const pick = (f) => {
    setFile(f || null)
    setErrors((er) => ({ ...er, resume: checkFile(f) }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const next = { ...Object.fromEntries(Object.keys(rules).map((k) => [k, check(k, values[k])])), resume: checkFile(file) }
    setErrors(next)
    const firstBad = Object.keys(next).find((k) => next[k])
    if (firstBad) return document.getElementById(firstBad)?.focus()

    setState({ status: 'sending' })
    const fd = new FormData()
    fd.append('Full name', values.fullName)
    fd.append('Mobile', values.mobile)
    if (values.email.trim()) fd.append('email', values.email)
    fd.append('Preferred role', values.role)
    fd.append('Location', values.location)
    fd.append('Experience', values.experience)
    fd.append('attachment', file) // arrives as an email attachment
    fd.append(HONEYPOT, form.elements[HONEYPOT]?.value || '')
    fd.append('_subject', `Job application: ${values.role} – ${values.fullName}`)
    const res = await submitForm(site.forms.careersEndpoint, fd)
    if (res.ok) {
      setState({ status: 'success' })
      setValues(empty)
      setFile(null)
    } else setState({ status: res.reason, message: res.message })
  }

  const mailto = `mailto:${careersEmail}?subject=${encodeURIComponent(`Job application – ${values.role} – ${values.fullName}`)}&body=${encodeURIComponent(
    `Full name: ${values.fullName}\nMobile: ${values.mobile}\nEmail: ${values.email}\nPreferred role: ${values.role}\nLocation: ${values.location}\nExperience: ${values.experience}\n\n(Please attach your resume to this email.)`,
  )}`

  if (state.status === 'success') {
    return (
      <FormStatus kind="success" title="Application submitted successfully">
        Thank you for applying to {site.brand}. Our recruitment team will contact you if your profile matches a current opening.{' '}
        <button type="button" className="font-semibold underline" onClick={() => setState({ status: 'idle' })}>Submit another application</button>
      </FormStatus>
    )
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5">
      <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="fullName" label="Full name" required error={errors.fullName}>
          <Input id="fullName" autoComplete="name" value={values.fullName} onChange={onChange} onBlur={onBlur} error={errors.fullName} />
        </Field>
        <Field id="mobile" label="Mobile number" required error={errors.mobile}>
          <Input id="mobile" type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" value={values.mobile} onChange={onChange} onBlur={onBlur} error={errors.mobile} />
        </Field>
        <Field id="email" label="Email address" error={errors.email} hint="Optional">
          <Input id="email" type="email" autoComplete="email" value={values.email} onChange={onChange} onBlur={onBlur} error={errors.email} hint="x" />
        </Field>
        <Field id="role" label="Preferred job role" required error={errors.role}>
          <Select id="role" options={jobRoleOptions} value={values.role} onChange={onChange} onBlur={onBlur} error={errors.role} />
        </Field>
        <Field id="location" label="Current / preferred location" required error={errors.location}>
          <Input id="location" autoComplete="address-level2" placeholder="City" value={values.location} onChange={onChange} onBlur={onBlur} error={errors.location} />
        </Field>
        <Field id="experience" label="Experience" required error={errors.experience}>
          <Select id="experience" options={experienceOptions} value={values.experience} onChange={onChange} onBlur={onBlur} error={errors.experience} />
        </Field>
      </div>

      <Field id="resume" label="Resume" required error={errors.resume} hint={`PDF or Word, up to ${maxMB} MB`}>
        <div
          onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files?.[0]) }}
          className={`flex flex-col items-start gap-3 border border-dashed p-5 sm:flex-row sm:items-center ${
            errors.resume ? 'border-red-500 bg-red-50/40' : drag ? 'border-accent bg-accent-light' : 'border-steel-300 bg-steel-50'
          }`}
        >
          {file ? (
            <div className="flex w-full items-center justify-between gap-3">
              <span className="flex min-w-0 items-center gap-3 text-[15px] text-navy-900">
                <FileText className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <span className="truncate">{file.name}</span>
                <span className="shrink-0 text-steel-500">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
              </span>
              <button type="button" onClick={() => { pick(null); if (fileRef.current) fileRef.current.value = '' }} className="p-2 text-steel-500 hover:text-red-600" aria-label="Remove file">
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <>
              <Upload className="h-6 w-6 text-steel-500" aria-hidden="true" />
              <p className="flex-1 text-[15px] text-steel-600">Drag and drop your resume here, or</p>
              <label className="cursor-pointer border border-navy-900/20 bg-white px-4 py-2.5 text-[15px] font-semibold text-navy-900 hover:border-navy-900 focus-within:outline focus-within:outline-2 focus-within:outline-accent">
                Choose file
                <input
                  ref={fileRef}
                  id="resume"
                  name="resume"
                  type="file"
                  accept={ACCEPT.join(',')}
                  className="sr-only"
                  aria-invalid={errors.resume ? 'true' : undefined}
                  aria-describedby={errors.resume ? 'resume-error' : 'resume-hint'}
                  onChange={(e) => pick(e.target.files?.[0])}
                />
              </label>
            </>
          )}
        </div>
      </Field>

      {state.status === 'not-configured' && (
        <FormStatus kind="not-configured" title="Online applications are not connected yet">
          Your details are complete, but this form has not been linked to our recruitment inbox. Please{' '}
          <a href={mailto} className="font-semibold underline">email your application</a> with your resume attached to {careersEmail}.
          <span className="mt-1 block text-[13px] opacity-80">Site owner: set <code>forms.careersEndpoint</code> in src/config/site.js.</span>
        </FormStatus>
      )}
      {state.status === 'error' && (
        <FormStatus kind="error" title="We could not submit your application">
          {state.message} You can also <a href={mailto} className="font-semibold underline">email your resume</a> to {careersEmail}.
        </FormStatus>
      )}

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <Button type="submit" disabled={state.status === 'sending'}>
          {state.status === 'sending' && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          {state.status === 'sending' ? 'Submitting…' : 'Submit Application'}
        </Button>
        <p className="text-[13px] text-steel-500">Fields marked <span className="text-red-600">*</span> are required.</p>
      </div>
    </form>
  )
}
