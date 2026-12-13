import { CheckCircle2, AlertCircle, Info } from 'lucide-react'

const control =
  'block w-full rounded border bg-white px-4 py-3 text-[16px] text-navy-900 placeholder:text-steel-400 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent'

export function Field({ id, label, required, error, hint, children, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-[14px] font-semibold text-navy-900">
        {label} {required && <span className="text-red-600" aria-hidden="true">*</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-[13px] text-steel-500">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-[13px] text-red-700"><AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />{error}</p>}
    </div>
  )
}

const aria = (id, error, hint) => ({
  id,
  name: id,
  'aria-invalid': error ? 'true' : undefined,
  'aria-describedby': error ? `${id}-error` : hint ? `${id}-hint` : undefined,
})

export function Input({ id, error, hint, ...p }) {
  return <input {...aria(id, error, hint)} className={`${control} h-12 ${error ? 'border-red-500' : 'border-steel-300'}`} {...p} />
}

export function Select({ id, error, hint, options, placeholder = 'Select an option', ...p }) {
  return (
    <select {...aria(id, error, hint)} className={`${control} h-12 appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10 select-chevron ${error ? 'border-red-500' : 'border-steel-300'}`} {...p}>
      <option value="">{placeholder}</option>
      {options.map((o) => (typeof o === 'string' ? <option key={o} value={o}>{o}</option> : <option key={o.value} value={o.value}>{o.label}</option>))}
    </select>
  )
}

export function Textarea({ id, error, hint, ...p }) {
  return <textarea {...aria(id, error, hint)} rows={5} className={`${control} ${error ? 'border-red-500' : 'border-steel-300'}`} {...p} />
}

/**
 * Status messages after submission.
 * kind: 'success' | 'error' | 'not-configured'
 */
export function FormStatus({ kind, title, children }) {
  const styles = {
    success: ['border-emerald-600 bg-emerald-50 text-emerald-900', CheckCircle2],
    error: ['border-red-600 bg-red-50 text-red-900', AlertCircle],
    'not-configured': ['border-amber-500 bg-amber-50 text-amber-950', Info],
  }
  const [cls, Ico] = styles[kind]
  return (
    <div role={kind === 'error' ? 'alert' : 'status'} className={`flex gap-3 border-l-4 p-4 ${cls}`}>
      <Ico className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      <div className="text-[15px] leading-relaxed">
        <p className="font-semibold">{title}</p>
        <div className="mt-1">{children}</div>
      </div>
    </div>
  )
}
