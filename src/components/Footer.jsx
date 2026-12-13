import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin } from 'lucide-react'

// Brand icons (lucide no longer ships brand logos)
const svg = (d) => (p) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d={d} /></svg>
const Linkedin = svg('M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z')
const Facebook = svg('M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46H16.6V4.46A21 21 0 0 0 14.3 4.3c-2.28 0-3.84 1.39-3.84 3.95v2.25H7.9v3h2.56V21h3.04z')
const Instagram = svg('M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.75a3.05 3.05 0 1 1 0-6.1 3.05 3.05 0 0 1 0 6.1zM17 6a1.1 1.1 0 1 0 0 2.2A1.1 1.1 0 0 0 17 6zM21.94 8.1c-.05-1.07-.3-2.02-1.08-2.8-.78-.78-1.73-1.03-2.8-1.08C16.96 4.15 7.04 4.15 5.94 4.22c-1.07.05-2.02.3-2.8 1.08-.78.78-1.03 1.73-1.08 2.8-.07 1.1-.07 10.7 0 11.8.05 1.07.3 2.02 1.08 2.8.78.78 1.73 1.03 2.8 1.08 1.1.07 11.02.07 12.12 0 1.07-.05 2.02-.3 2.8-1.08.78-.78 1.03-1.73 1.08-2.8.07-1.1.07-10.7 0-11.8z')
import Logo from './Logo'
import { site, isSet, fullAddress } from '../config/site'
import { useContent, useL } from '../lib/i18n'

const companyLinks = (L) => [
  { to: '/about', label: L('About Us', 'हमारे बारे में') },
  { to: '/why-choose-us', label: L('Why Choose Us', 'हमें क्यों चुनें') },
  { to: '/industries', label: L('Industries', 'इंडस्ट्रीज़') },
  { to: '/careers', label: L('Careers', 'करियर') },
  { to: '/faq', label: L('FAQ', 'सवाल-जवाब') },
  { to: '/contact', label: L('Contact Us', 'संपर्क करें') },
]

export default function Footer() {
  const L = useL()
  const { services } = useContent()
  const company = companyLinks(L)
  const c = site.contact
  const socials = [
    { href: site.social.linkedin, Icon: Linkedin, label: 'LinkedIn' },
    { href: site.social.facebook, Icon: Facebook, label: 'Facebook' },
    { href: site.social.instagram, Icon: Instagram, label: 'Instagram' },
  ].filter((s) => isSet(s.href))

  return (
    <footer className="bg-navy-950 text-white/70">
      <div className="container grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed">
            {L('Manpower supply, workforce outsourcing and payroll solutions for businesses that depend on reliable people.', 'उन बिज़नेस के लिए मैनपावर सप्लाई, वर्कफ़ोर्स आउटसोर्सिंग और पेरोल सॉल्यूशंस, जो भरोसेमंद लोगों पर चलते हैं।')}
          </p>
          {socials.length > 0 && (
            <div className="mt-6 flex gap-3">
              {socials.map(({ href, Icon, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="flex h-10 w-10 items-center justify-center border border-white/15 hover:border-white hover:text-white">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-display text-[15px] font-semibold text-white">{L('Services', 'सर्विसेज़')}</h3>
          <ul className="mt-5 space-y-3 text-[15px]">
            {services.filter((s) => s.enabled).map((s) => (
              <li key={s.id}><Link to={`/services#${s.id}`} className="hover:text-white">{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className="font-display text-[15px] font-semibold text-white">{L('Company', 'कंपनी')}</h3>
          <ul className="mt-5 space-y-3 text-[15px]">
            {company.map((l) => (
              <li key={l.to}><Link to={l.to} className="hover:text-white">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-display text-[15px] font-semibold text-white">{L('Get in touch', 'संपर्क')}</h3>
          <ul className="mt-5 space-y-4 text-[15px]">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
              <address className="not-italic">{fullAddress()}</address>
            </li>
            {isSet(c.phoneDial) && (
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <a href={`tel:${c.phoneDial}`} className="hover:text-white">{c.phone}</a>
              </li>
            )}
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
              <a href={`mailto:${c.email}`} className="break-all hover:text-white">{c.email}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-2 py-6 text-[13px] text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}. {L('All rights reserved.', 'सर्वाधिकार सुरक्षित।')}</p>
          <p>{L(`${site.brand} is a brand of ${site.legalName}.`, `${site.brand}, ${site.legalName} का एक ब्रांड है।`)}</p>
        </div>
      </div>
    </footer>
  )
}
