import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SmartImage from './SmartImage'
import { useL } from '../lib/i18n'

const btnBase =
  'inline-flex items-center justify-center gap-2 px-5 h-12 text-[15px] font-semibold rounded transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60 disabled:cursor-not-allowed'

const variants = {
  primary: 'bg-accent text-white hover:bg-accent-dark',
  navy: 'bg-navy-900 text-white hover:bg-navy-700',
  outline: 'border border-navy-900/20 text-navy-900 hover:border-navy-900 bg-white',
  light: 'border border-white/40 text-white hover:bg-white hover:text-navy-900',
  text: 'h-auto px-0 text-accent hover:text-accent-dark',
}

/** Router-aware button. Use `to` for internal routes, `href` for external/tel/mailto. */
export function Button({ to, href, variant = 'primary', arrow = false, className = '', children, ...rest }) {
  const cls = `${btnBase} ${variants[variant]} ${className}`
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
    </>
  )
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{inner}</a>
  return <button className={cls} {...rest}>{inner}</button>
}

/** Highlighted section label, e.g. "Who we are". Use `light` on dark backgrounds. */
export function Eyebrow({ children, light = false, className = '' }) {
  return (
    <p
      className={`inline-flex w-fit max-w-full items-center gap-2.5 rounded-full px-4 py-1.5 text-[15px] font-semibold md:text-base ${
        light ? 'bg-white/10 text-sky-300 ring-1 ring-white/15' : 'bg-accent-light text-accent ring-1 ring-accent/15'
      } ${className}`}
    >
      <span className={`h-2 w-2 rounded-full ${light ? 'bg-sky-300' : 'bg-accent'}`} aria-hidden="true" />
      {children}
    </p>
  )
}

export function SectionHeader({ label, title, intro, align = 'left', light = false, className = '' }) {
  return (
    <div className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      {label && <Eyebrow light={light} className="mb-5">{label}</Eyebrow>}
      <h2 className={`font-display text-3xl font-bold leading-tight tracking-tight md:text-[2.5rem] ${light ? 'text-white' : 'text-navy-900'}`}>
        {title}
      </h2>
      {intro && <p className={`mt-4 text-[17px] leading-relaxed ${light ? 'text-white/75' : 'text-steel-600'}`}>{intro}</p>}
    </div>
  )
}

/** Clearly marked placeholder for company details not yet provided. */
export function Pending({ children = 'To be added', light = false }) {
  return (
    <span
      className={`inline-block border border-dashed px-1.5 text-[0.85em] italic ${
        light ? 'border-white/30 text-white/55' : 'border-steel-300 text-steel-500'
      }`}
      title="Add this in src/config/site.js"
    >
      {children}
    </span>
  )
}

/** Inner-page header band. `image` adds a photo on the right on large screens. */
export function PageHero({ label, title, intro, image, children }) {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div className="container relative z-10 grid items-center gap-10 py-16 md:py-20 lg:grid-cols-12">
        <div className={image ? 'lg:col-span-7' : 'lg:col-span-9'}>
          {label && <Eyebrow light className="mb-5">{label}</Eyebrow>}
          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl">{title}</h1>
          {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{intro}</p>}
          {children}
        </div>
      </div>
      {image && (
        <div className="absolute inset-y-0 right-0 hidden w-[38%] lg:block">
          <SmartImage name={image} eager dark className="h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900 to-transparent" />
        </div>
      )}
    </section>
  )
}

export function CtaBand({ title, text, primary, secondary }) {
  const L = useL()
  title = title ?? L("Let's Build a Stronger Workforce Together.", 'आइए मिलकर एक मज़बूत वर्कफ़ोर्स बनाएँ।')
  text = text ?? L('Tell us about your roles, locations and timelines. Our team will respond with a staffing plan suited to your operations.', 'हमें अपने रोल, लोकेशन और टाइमलाइन बताएँ। हमारी टीम आपके काम के हिसाब से स्टाफिंग प्लान के साथ जवाब देगी।')
  primary = primary ?? { to: '/contact', label: L('Discuss Your Workforce Requirements', 'अपनी वर्कफ़ोर्स की ज़रूरत बताएँ') }
  return (
    <section className="bg-accent">
      <div className="container flex flex-col items-start justify-between gap-8 py-14 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold leading-tight text-white md:text-[2.25rem]">{title}</h2>
          <p className="mt-3 text-[17px] text-white/85">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button to={primary.to} variant="navy" arrow>{primary.label}</Button>
          {secondary && <Button to={secondary.to} href={secondary.href} variant="light">{secondary.label}</Button>}
        </div>
      </div>
    </section>
  )
}
